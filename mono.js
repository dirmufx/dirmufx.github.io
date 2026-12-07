/* ===== MODE HITAM PUTIH DirmuFX =====
   true  = seluruh web hitam putih + logo hitam putih
   false = kembali ke warna hijau semula (file lain tidak perlu diubah) */
window.DFX_MONO=true;
(function(){
if(!window.DFX_MONO)return;
var d=document,h=d.documentElement;h.classList.add("mono");
var l=d.createElement("link");l.rel="stylesheet";l.href="mono.css?v=1";d.head.appendChild(l);
function go(){
  var v=d.createElement("div");v.id="monoVeil";v.setAttribute("aria-hidden","true");d.body.appendChild(v);
  d.querySelectorAll('img[src^="logo-club-bulat"]').forEach(function(i){i.src="logo-club-mono-bulat.png?v=1"});
  d.querySelectorAll('link[rel="apple-touch-icon"]').forEach(function(i){i.href="apple-touch-icon-mono.png?v=1"});
  var f=d.querySelector('link[rel="icon"]');if(f){f.type="image/png";f.href="icon-512-mono.png?v=1"}
  var m=d.querySelector('meta[name="theme-color"]');if(m)m.content="#ffffff";
}
if(d.body)go();else d.addEventListener("DOMContentLoaded",go);
})();
