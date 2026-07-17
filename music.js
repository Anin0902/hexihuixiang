(function(){
  const inFrame=window.top!==window.self;
  const current=location.pathname.split('/').pop()+(location.search||'');

  if(inFrame){
    document.querySelectorAll('a[href="index.html"]').forEach(a=>a.setAttribute('href','home.html'));
    try{parent.postMessage({type:'route',route:current},'*');parent.postMessage({type:'title',title:document.title},'*')}catch(e){}
    const resume=()=>{try{if(parent.__hexiaudioPlay)parent.__hexiaudioPlay()}catch(e){}};
    document.addEventListener('pointerdown',resume,{passive:true,once:true});
    document.addEventListener('keydown',resume,{once:true});
    return;
  }

  if(!document.body.classList.contains('shell-page')){
    location.replace('index.html#'+encodeURIComponent(current||'home.html'));
    return;
  }

  const KEY='hexihuixiang-music';
  const audio=document.createElement('audio');
  audio.src='assets/audio/background-music.mp3';
  audio.loop=true;
  audio.preload='auto';
  audio.autoplay=true;
  audio.volume=.38;
  audio.setAttribute('playsinline','');
  document.body.appendChild(audio);

  const button=document.createElement('button');
  button.className='music-control';
  button.type='button';
  button.innerHTML='<i><b></b><b></b><b></b></i><span>播放音乐</span>';
  document.body.appendChild(button);

  let playing=false;
  function render(){button.classList.toggle('is-playing',playing);button.querySelector('span').textContent=playing?'暂停音乐':'播放音乐'}
  async function play(){try{await audio.play();playing=true;localStorage.setItem(KEY,'on');render();return true}catch(e){playing=false;render();return false}}
  function pause(){audio.pause();playing=false;localStorage.setItem(KEY,'off');render()}
  window.__hexiaudioPlay=()=>{if(localStorage.getItem(KEY)!=='off')return play()};
  button.addEventListener('click',e=>{e.stopPropagation();playing?pause():play()});
  audio.addEventListener('play',()=>{playing=true;render()});
  audio.addEventListener('pause',()=>{playing=false;render()});

  if(localStorage.getItem(KEY)!=='off')play();else render();
})();
