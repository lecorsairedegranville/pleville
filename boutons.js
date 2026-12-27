/* Clic sonore des boutons de verre (un seul tic, bref) */
(function(){var ctx;function tic(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume();var t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.setValueAtTime(2200,t);o.frequency.exponentialRampToValueAtTime(500,t+.04);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.08);}catch(e){}}
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest(".btn,.nav a,.menu-toggle,.dep-ins,.rc-next,.rc-act button");if(b)tic();},true);})();

/* Incrustation « La Course Duvivier au Québec » (27.12.2026). Une fois par visite ; fermeture par le bouton, la croix, le fond ou Échap. */
(function(){function ouvrir(){try{if(sessionStorage.getItem("pl_cdq")==="1")return;}catch(e){}
if(location.pathname.indexOf("/contact")===0)return;
var s=document.createElement("style");s.textContent=".pl-cdq{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(27,42,65,.72)}.pl-cdq .f{position:relative;box-sizing:border-box;width:100%;max-width:520px;max-height:100%;overflow:auto;background:#FBF5E6;color:#2A1B0E;border:4px double #C9A445;box-shadow:0 18px 50px rgba(0,0,0,.45);padding:26px 24px 22px;text-align:center;font-family:'Noto Serif',Georgia,serif}.pl-cdq img{width:74px;height:74px;display:block;margin:0 auto 8px}.pl-cdq .s{margin:0;font:600 12px/1.4 'Public Sans',system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#5C4A36}.pl-cdq h2{margin:8px 0 12px;font-size:27px;line-height:1.25;color:#8B1A10}.pl-cdq p.t{margin:0 0 12px;font-size:17px;line-height:1.6}.pl-cdq p.q{margin:0 0 14px;font-size:16px;font-style:italic}.pl-cdq .x{position:absolute;top:6px;right:8px;width:44px;height:44px;border:0;background:none;color:#5C4A36;font-size:30px;line-height:1;cursor:pointer}.pl-cdq .btn{display:inline-block}@media(max-width:420px){.pl-cdq .f{padding:20px 16px 18px}.pl-cdq h2{font-size:23px}.pl-cdq img{width:58px;height:58px}}";
document.head.appendChild(s);
var d=document.createElement("div");d.className="pl-cdq";
d.innerHTML='<div class="f" role="dialog" aria-modal="true" aria-labelledby="pl-cdq-t"><button type="button" class="x" aria-label="Fermer">\u00d7</button><img src="/sutterfield-embleme.svg" alt="\u00c9ditions Sutterfield"><p class="s">La Course Duvivier</p><h2 id="pl-cdq-t">Cap sur le Qu\u00e9bec, \u00e0 la recherche de nos descendants</h2><p class="t">Aux XVII<sup>e</sup> et XVIII<sup>e</sup> si\u00e8cles, des Granvillais sont venus au Qu\u00e9bec. La Course Duvivier part \u00e0 la recherche de leurs descendants, en remontant les arbres g\u00e9n\u00e9alogiques.</p><p class="q">Vous pensez descendre d\u2019un Granvillais ?</p><a class="btn" href="/contact">\u00c9crivez-nous</a></div>';
var avant=document.activeElement,x=d.querySelector(".x"),a=d.querySelector("a");
function noter(){try{sessionStorage.setItem("pl_cdq","1");}catch(e){}}
function fermer(){noter();d.remove();document.removeEventListener("keydown",touche);if(avant&&avant.focus)avant.focus();}
function touche(e){if(e.key==="Escape")fermer();else if(e.key==="Tab"){e.preventDefault();(document.activeElement===x?a:x).focus();}}
x.addEventListener("click",fermer);a.addEventListener("click",noter);d.addEventListener("click",function(e){if(e.target===d)fermer();});document.addEventListener("keydown",touche);
document.body.appendChild(d);x.focus();}
if(document.body)ouvrir();else document.addEventListener("DOMContentLoaded",ouvrir);})();

/* Incrustation permanente « Course Duvivier sur Cap Origines » (27.12.2026). Bandeau fixe en bas, sur toutes les pages, sans fermeture. */
(function(){function poser(){if(document.querySelector(".pl-perm"))return;
var s=document.createElement("style");s.textContent=".pl-perm{position:fixed;left:0;right:0;bottom:0;z-index:1500;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 18px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#1B2A41;color:#F3EBD3;border-top:4px double #C9A445;text-align:center;font:400 16px/1.45 'Noto Serif',Georgia,serif}.pl-perm p{margin:0;max-width:760px}.pl-perm a.btn{display:inline-block;max-width:100%;white-space:normal;text-align:center}@media(max-width:600px){.pl-perm{font-size:13.5px;gap:6px;padding-top:8px}}";
document.head.appendChild(s);
var b=document.createElement("aside");b.className="pl-perm";b.setAttribute("aria-label","Course Duvivier sur Cap Origines");
b.innerHTML='<p>Vous voulez partir \u00e0 la recherche des descendants de nos anc\u00eatres granvillais, install\u00e9s aujourd\u2019hui au Qu\u00e9bec ?</p><a class="btn" href="https://caporigines.com/#bureau-penouille">Participez \u00e0 la Course Duvivier sur Cap Origines !</a>';
document.body.appendChild(b);
function place(){document.body.style.paddingBottom=b.offsetHeight+"px";}
place();window.addEventListener("resize",place);if(window.ResizeObserver)new ResizeObserver(place).observe(b);}
if(document.body)poser();else document.addEventListener("DOMContentLoaded",poser);})();
