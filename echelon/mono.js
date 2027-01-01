/* ===== MODE HITAM PUTIH ECHELON Trade =====
   DFX_MONO=true  : seluruh web hitam putih (+ logo)
   DFX_MONO=false : warna hijau semula; hanya logo bulat di Beranda yang tetap hitam
   DFX_LOGO_HITAM=false : logo bulat juga kembali hijau */
window.DFX_MONO=false;
window.DFX_LOGO_HITAM=false;
(function(){
var d=document,h=d.documentElement;
if(window.DFX_MONO){h.classList.add("mono");var l=d.createElement("link");l.rel="stylesheet";l.href="mono.css?v=2";d.head.appendChild(l)}
function go(){
  if(window.DFX_LOGO_HITAM||window.DFX_MONO)d.querySelectorAll('img[src^="logo-club-bulat"]').forEach(function(i){i.src="logo-club-mono-bulat.png?v=1"});
  if(!window.DFX_MONO)return;
  d.querySelectorAll('link[rel="apple-touch-icon"]').forEach(function(i){i.href="apple-touch-icon-mono.png?v=1"});
  var f=d.querySelector('link[rel="icon"]');if(f){f.type="image/png";f.href="icon-512-mono.png?v=1"}
  var m=d.querySelector('meta[name="theme-color"]');if(m)m.content="#ffffff";
}
if(d.body)go();else d.addEventListener("DOMContentLoaded",go);
})();
