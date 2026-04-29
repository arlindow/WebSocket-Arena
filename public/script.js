const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const online = document.getElementById('online');

const protocol = location.protocol === 'https:' ? 'wss://' : 'ws://';
const ws = new WebSocket(protocol + location.host);

let myId = null;
let players = {};
let me = { x:100, y:100, speed:5 };

ws.onmessage = (event)=>{
  const data = JSON.parse(event.data);

  if(data.type === 'init') myId = data.id;
  if(data.type === 'players'){
    players = data.players;
    online.textContent = Object.keys(players).length;
  }
};

function sendMove(){
  ws.send(JSON.stringify({ type:'move', x:me.x, y:me.y }));
}

document.addEventListener('keydown', e=>{
  if(e.key==='ArrowUp') me.y -= me.speed;
  if(e.key==='ArrowDown') me.y += me.speed;
  if(e.key==='ArrowLeft') me.x -= me.speed;
  if(e.key==='ArrowRight') me.x += me.speed;
  sendMove();
});

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  for(const id in players){
    const p = players[id];
    ctx.fillStyle = id === myId ? '#22c55e' : '#3b82f6';
    ctx.fillRect(p.x,p.y,30,30);
    ctx.fillStyle = '#fff';
    ctx.fillText(id,p.x,p.y-5);
  }

  requestAnimationFrame(draw);
}

draw();