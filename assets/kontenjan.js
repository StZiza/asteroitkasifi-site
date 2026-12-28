/* Canlı kontenjan: başvuru sisteminden (basvuru.asteroitkasifi.com) doluluk oranını okur
   ve Kampanyalar sayfasındaki ilgili satırı günceller. Okunamazsa sayfa olduğu gibi kalır.
   Not: başvuru sistemi yalnızca config.php içindeki cors_origins adreslerine yanıt verir. */
(function () {
  var API = 'https://basvuru.asteroitkasifi.com/api/kontenjan.php';
  function t(iso) { try { return new Date(iso).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }); } catch (e) { return ''; } }
  if (typeof fetch !== 'function') return;
  fetch(API).then(function (r) { return r.json(); }).then(function (d) {
    if (!d || !d.kampanya || !d.kontenjan) return;
    var h = [].filter.call(document.querySelectorAll('h3'), function (e) { return e.textContent.trim().indexOf(d.kampanya + '. ') === 0; })[0];
    if (!h) return;
    var row = h.parentNode.parentNode;
    var dolu = Math.max(0, Math.min(d.kontenjan, d.dolu || 0)), pct = Math.round(dolu / d.kontenjan * 100);
    var S = {
      yakinda: ['YAKINDA', '#2ABF64', 'Başvurular ' + t(d.basvuru_acilis) + ' itibarıyla açılıyor.'],
      acik: ['BAŞVUR', '#2ABF64', 'Başvurular açık · son başvuru ' + t(d.basvuru_kapanis)],
      yedek: ['BAŞVUR', '#2ABF64', 'Başvurular açık. Yeterli sayıda başvuru geldiğinde form kapanır.'],
      dolu: ['KAPANDI', '#777777', 'Başvurular kapandı.'],
      kapandi: ['KAPANDI', '#777777', 'Başvurular kapandı.']
    }[d.form];
    var bar = row.querySelector('.ak-bar'), fill = row.querySelector('.ak-bar-fill'), txt = row.querySelector('.ak-bar-text'), note = row.querySelector('.ak-bar-not'), btn = row.querySelector('.ak-durum');
    if (bar) bar.setAttribute('aria-valuenow', pct);
    if (fill) fill.style.width = pct + '%';
    if (txt) { txt.textContent = dolu + ' / ' + d.kontenjan + ' takım · %' + pct; txt.style.color = pct >= 30 ? '#FFFFFF' : '#333333'; }
    if (S && btn) { btn.textContent = S[0]; btn.style.background = S[1]; }
    if (S && note) note.textContent = S[2];
  }).catch(function () {});
})();
