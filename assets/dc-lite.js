/* dc-lite: tiny renderer for the Asteroit Kâşifi pages.
   The page markup lives in <template id="tpl">. {{a.b}} inserts a value,
   <template data-for="list" data-as="x"> repeats, <template data-if="v"> shows when v is truthy,
   onclick="{{fn}}" etc. bind events, ref="{{fn}}" passes the element. */
(function () {
  function get(scope, path) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  var ONE = /^\s*\{\{([^}]+)\}\}\s*$/, ANY = /\{\{([^}]+)\}\}/g;
  function str(s, scope) { return s.replace(ANY, function (_, p) { var v = get(scope, p); return v == null ? '' : String(v); }); }
  function build(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) { out.push(document.createTextNode(str(n.nodeValue, scope))); continue; }
      if (n.nodeType !== 1) continue;
      if (n.tagName === 'TEMPLATE' && n.hasAttribute('data-for')) {
        var list = get(scope, n.getAttribute('data-for')) || [], as = n.getAttribute('data-as');
        for (var j = 0; j < list.length; j++) { var s = Object.create(scope); s[as] = list[j]; build(n.content.childNodes, s, out); }
        continue;
      }
      if (n.tagName === 'TEMPLATE' && n.hasAttribute('data-if')) {
        if (get(scope, n.getAttribute('data-if'))) build(n.content.childNodes, scope, out);
        continue;
      }
      var el = n.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(n.namespaceURI, n.tagName) : document.createElement(n.tagName);
      el._ev = {};
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value;
        if (name.indexOf('on') === 0 && ONE.test(val)) { el._ev[name.slice(2)] = get(scope, ONE.exec(val)[1]); continue; }
        if (name === 'ref' && ONE.test(val)) { el._ref = get(scope, ONE.exec(val)[1]); continue; }
        el.setAttribute(name, str(val, scope));
      }
      var kids = []; build((n.content || n).childNodes, scope, kids);
      for (var k = 0; k < kids.length; k++) el.appendChild(kids[k]);
      out.push(el);
    }
    return out;
  }
  function handler(e) { var f = e.currentTarget._ev && e.currentTarget._ev[e.type]; if (typeof f === 'function') f(e); }
  function wire(el) {
    if (el.nodeType !== 1) return;
    el._on = el._on || {};
    for (var t in el._ev) if (!el._on[t]) { el.addEventListener(t, handler); el._on[t] = 1; }
    if (typeof el._ref === 'function') el._ref(el);
    for (var c = el.firstChild; c; c = c.nextSibling) wire(c);
  }
  function morph(parent, next) {
    var old = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < next.length; i++) {
      var o = old[i], n = next[i];
      if (!o) { parent.appendChild(n); continue; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { parent.replaceChild(n, o); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
      var a;
      if (!o.hasAttribute('data-keep')) {
      for (a = o.attributes.length - 1; a >= 0; a--) { var nm = o.attributes[a].name; if (!n.hasAttribute(nm)) o.removeAttribute(nm); }
      for (a = 0; a < n.attributes.length; a++) { var at = n.attributes[a]; if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value); }
      }
      o._ev = n._ev; o._ref = n._ref;
      morph(o, Array.prototype.slice.call(n.childNodes));
    }
    for (var j = old.length - 1; j >= next.length; j--) parent.removeChild(old[j]);
  }
  window.DCLogic = function (props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (p) {
    var s = typeof p === 'function' ? p(this.state) : p;
    for (var k in s) this.state[k] = s[k];
    if (this._render) this._render();
  };
  window.DCLite = {
    mount: function (Comp) {
      var tpl = document.getElementById('tpl'), root = document.getElementById('app');
      var c = new Comp({});
      c._render = function () {
        var vals = c.renderVals ? c.renderVals() : {};
        morph(root, build(tpl.content.childNodes, vals, []));
        wire(root);
      };
      c._render();
      if (c.componentDidMount) c.componentDidMount();
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    }
  };
})();
