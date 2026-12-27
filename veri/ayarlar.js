/* AYARLAR
   E-posta listesi formu Zoho Campaigns'e gider (form: "Web sitesi e-posta listesi", liste: Asteroit Kâşifi Genel).
   Zoho kendi teşekkür sayfasını yeni sekmede açar. */
document.addEventListener('submit', function (e) {
  if (e.target.id !== 'bulten') return;
  var spm = e.target.querySelector('[name=zc_spmSubmit]');
  if (spm) spm.parentNode.removeChild(spm);
  var b = e.target.querySelector('button');
  setTimeout(function () { if (b) b.textContent = 'Teşekkürler!'; e.target.reset(); }, 50);
});
