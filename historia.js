(function(){
var S=window.sessionStorage;
function g(k){try{return S.getItem(k)}catch(e){return null}}
function s(k,v){try{S.setItem(k,v)}catch(e){}}
var pag=location.pathname.split('/').pop();
if(pag===''||pag==='index.html'){s('ruta','');s('t','0')}
var ruta=g('ruta');
[].forEach.call(document.querySelectorAll('[data-ruta]'),function(el){if(el.getAttribute('data-ruta')===ruta)el.classList.add('on')});
[].forEach.call(document.querySelectorAll('[data-guardar]'),function(a){a.addEventListener('click',function(){s('ruta',a.getAttribute('data-guardar'))})});
/* Música: solo audio de YouTube (el reproductor queda oculto) */
var cont=document.createElement('div');cont.id='yt';cont.setAttribute('aria-hidden','true');document.body.appendChild(cont);
var btn=document.createElement('button');btn.id='sonido';btn.type='button';btn.textContent='♪ Sonido: no';btn.setAttribute('aria-label','Activar o silenciar la música ambiente');document.body.appendChild(btn);
var pl;
window.onYouTubeIframeAPIReady=function(){
pl=new YT.Player('yt',{height:'1',width:'1',videoId:'0R4sVTzDxPQ',playerVars:{autoplay:1,controls:0,loop:1,playlist:'0R4sVTzDxPQ',playsinline:1},
events:{onReady:function(e){e.target.setVolume(55);e.target.seekTo(parseFloat(g('t'))||0,true);if(g('musica')!=='0')e.target.playVideo()},
onStateChange:function(e){btn.textContent=e.data===1?'♪ Sonido: sí':'♪ Sonido: no'}}})};
btn.addEventListener('click',function(){if(!pl)return;if(pl.getPlayerState()===1){pl.pauseVideo();s('musica','0')}else{pl.playVideo();s('musica','1')}});
window.addEventListener('pagehide',function(){if(pl&&pl.getCurrentTime)s('t',pl.getCurrentTime())});
var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t);
})();
