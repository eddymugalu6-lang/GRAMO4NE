const tabs=[...document.querySelectorAll('.tab')], panels=[...document.querySelectorAll('.panel')];
function show(id){tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===id));panels.forEach(p=>p.classList.toggle('active',p.id===id));}
tabs.forEach(t=>t.addEventListener('click',()=>show(t.dataset.tab)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
document.getElementById('themeBtn').addEventListener('click',()=>document.body.classList.toggle('amoled'));
document.getElementById('ytForm').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('ytQuery').value.trim();if(q)window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank','noopener');});
const input=document.getElementById('audioFiles'), list=document.getElementById('trackList'), audio=document.getElementById('audio');
let urls=[];
input.addEventListener('change',()=>{urls.forEach(URL.revokeObjectURL);urls=[];list.innerHTML='';[...input.files].forEach(file=>{if(!file.type.startsWith('audio/'))return;const url=URL.createObjectURL(file);urls.push(url);const li=document.createElement('li'),btn=document.createElement('button');btn.textContent='♫  '+file.name;btn.addEventListener('click',()=>{audio.src=url;audio.play();document.getElementById('trackName').textContent=file.name;document.getElementById('trackStatus').textContent='Playing from your device';});li.appendChild(btn);list.appendChild(li);});if(!list.children.length)list.innerHTML='<li class="empty">No supported audio files selected.</li>';});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
