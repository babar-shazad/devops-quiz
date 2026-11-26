// DevOps Live Quiz - zero dependencies. Run: node server.js
const http = require('http');
const KEY = process.env.HOST_KEY || 'teacher';   // teacher password
const PORT = process.env.PORT || 3000;
const T = 10000;                                  // 10 seconds per question

// [question, [options], correctIndex]
const Q = [
["Which command lists running Docker containers?",["docker ps","docker images","docker build","docker pull"],0],
["Which Git command integrates another branch into the current branch?",["git fetch","git clone","git merge","git stash"],2],
["What does CI stand for in CI/CD?",["Continuous Integration","Code Inspection","Container Isolation","Cloud Infrastructure"],0],
["Which Dockerfile instruction sets the base image?",["RUN","FROM","CMD","COPY"],1],
["What is the smallest deployable unit in Kubernetes?",["Node","Deployment","Pod","Service"],2],
["Which Terraform command previews changes without applying them?",["terraform init","terraform plan","terraform destroy","terraform fmt"],1],
["Which of these is an Infrastructure as Code tool?",["Grafana","Nagios","Jenkins","Terraform"],3],
["What is Jenkins' default web port?",["80","3000","8080","5000"],2],
["Ansible playbooks are written in which format?",["XML","YAML","INI only","Java"],1],
["Which command scales a Kubernetes deployment?",["kubectl scale deployment","kubectl grow pod","kubectl resize node","kubectl expand svc"],0],
["Blue-green deployment means:",["Deploying only at night","Two identical environments with traffic switched between them","Deploying to 5% of users","Rolling back all code"],1],
["Which command shows commit history in Git?",["git status","git diff","git log","git show-branch -x"],2],
["Prometheus is mainly used for:",["Building images","Monitoring and alerting","Provisioning VMs","Source control"],1],
["Why are Docker volumes used?",["To speed up CPU","To persist data beyond a container's life","To encrypt images","To expose ports"],1],
["Which Kubernetes object gives pods a stable IP/DNS name?",["ConfigMap","Secret","Namespace","Service"],3],
["Which statement about Ansible is true?",["It requires an agent on every node","It is agentless and typically uses SSH","It only runs on Windows","It needs a master database"],1],
["A Jenkinsfile is used to define:",["Container networking","Pipeline as code","Cloud billing","Git hooks only"],1],
["What does git rebase do compared to merge?",["Deletes the branch","Replays commits onto a new base, rewriting history","Pushes to remote","Creates a tag"],1],
["Docker Compose is used to:",["Define and run multi-container apps via YAML","Monitor clusters","Scan code for bugs","Create VMs"],0],
["A canary release:",["Deploys to everyone at once","Rolls out gradually to a small subset of users first","Needs no monitoring","Only works on-premises"],1],
["Which is one of the DORA metrics?",["Lines of code","Number of developers","Deployment frequency","Server RAM"],2],
["Kubernetes ConfigMap is meant to store:",["Passwords","Non-confidential configuration data","Container images","Persistent disks"],1],
["What is the purpose of the Terraform state file?",["Store source code","Map configuration to real-world resources","Hold SSH keys","Cache Docker layers"],1],
["In a Dockerfile, each instruction typically:",["Creates a cached image layer","Starts a new container","Deletes previous layers","Opens a port"],0],
["Which command shows a pod's logs?",["kubectl describe node","kubectl get logs","kubectl logs <pod>","kubectl show <pod>"],2],
["Which Kubernetes probe failure causes the container to be restarted?",["Readiness probe","Liveness probe","Startup gate","Ingress probe"],1],
["'Shift-left' in DevOps means:",["Moving servers to another region","Doing testing and security earlier in the lifecycle","Deploying less often","Merging ops and finance"],1],
["Which stack is commonly used for centralized log aggregation?",["ELK (Elasticsearch, Logstash, Kibana)","LAMP","MEAN","JUnit"],0],
["Idempotency in configuration management means:",["Running it repeatedly gives the same end state","It runs only once ever","It needs manual approval","It encrypts all data"],0],
["Which command undoes the last commit but keeps changes staged?",["git reset --hard HEAD~1","git reset --soft HEAD~1","git revert --abort","git clean -fd"],1]
];

let S;
function reset() { S = { status: 'lobby', i: -1, t: 0, players: {} }; }
reset();
setInterval(() => {
  if (S.status === 'running' && Date.now() - S.t >= T) {
    S.i++; S.t = Date.now();
    if (S.i >= Q.length) S.status = 'finished';
  }
}, 200);
const left = () => S.status === 'running' ? Math.max(0, T - (Date.now() - S.t)) : 0;
const clean = s => String(s || '').trim().slice(0, 40);

const STUDENT = `<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>DevOps Quiz</title>
<style>*{box-sizing:border-box}body{font-family:system-ui,sans-serif;margin:0;padding:16px;background:#0f172a;color:#f1f5f9;max-width:560px;margin:auto}
input,button{width:100%;padding:14px;font-size:17px;border-radius:10px;border:0;margin:6px 0}input{background:#1e293b;color:#fff}
button{background:#3b82f6;color:#fff;font-weight:600}.o{background:#1e293b;text-align:left}.o.sel{background:#16a34a}
.bar{height:8px;background:#334155;border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;background:#facc15;transition:width .3s linear}
h2{line-height:1.3}.c{text-align:center;margin-top:60px}</style></head><body>
<div id=j><h1>DevOps Quiz</h1><input id=n placeholder="Your name"><input id=r placeholder="Registration number"><button onclick=join()>Join</button><p id=e style=color:#f87171></p></div>
<div id=g style=display:none></div>
<script>
const $=id=>document.getElementById(id);let reg=localStorage.reg||'',cur=-2,sel=-1;
if(reg){$('n').value=localStorage.nm||'';$('r').value=reg;join()}
async function join(){const name=$('n').value.trim(),r=$('r').value.trim();
 if(!name||!r){$('e').textContent='Enter name and registration number';return}
 const d=await (await fetch('/api/join',{method:'POST',body:JSON.stringify({name,reg:r})})).json();
 reg=r;localStorage.reg=r;localStorage.nm=name;$('j').style.display='none';$('g').style.display='block';poll()}
async function poll(){try{const d=await (await fetch('/api/state?reg='+encodeURIComponent(reg))).json();draw(d)}catch(e){}setTimeout(poll,700)}
function draw(d){const g=$('g');
 if(d.status==='lobby'){cur=-2;g.innerHTML='<div class=c><h2>You are in! ✅</h2><p>Waiting for the teacher to start…</p></div>';return}
 if(d.status==='finished'){cur=-2;g.innerHTML='<div class=c><h1>Quiz finished 🎉</h1><h2>Your score: '+d.score+' / '+d.total+'</h2></div>';return}
 if(d.i!==cur){cur=d.i;sel=-1;g.innerHTML='<p>Question '+(d.i+1)+' of '+d.total+' · Score: <b id=s></b></p><div class=bar><i id=b></i></div><h2 id=q></h2><div id=os></div><p id=t></p>';
  $('q').textContent=d.q.q;d.q.o.forEach((x,k)=>{const b=document.createElement('button');b.className='o';b.textContent=x;b.onclick=()=>pick(k);$('os').appendChild(b)})}
 if(d.a>=0)sel=d.a;[...$('os').children].forEach((b,k)=>b.className='o'+(k===sel?' sel':''));
 $('s').textContent=d.score;$('b').style.width=(d.left/100)+'%';$('t').textContent=sel>=0?'Answer locked ✔ — wait for next question':'⏱ '+Math.ceil(d.left/1000)+'s'}
async function pick(k){if(sel>=0)return;sel=k;[...$('os').children].forEach((b,x)=>b.className='o'+(x===k?' sel':''));
 fetch('/api/answer',{method:'POST',body:JSON.stringify({reg,q:cur,a:k})})}
</script></body></html>`;

const HOST = `<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Host</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#0f172a;color:#f1f5f9;display:flex;height:100vh}
#l{width:36%;padding:24px;text-align:center;background:#111c33}#qr{background:#fff;padding:14px;display:inline-block;border-radius:12px;margin:12px}
#r{flex:1;padding:24px;overflow:auto}button{padding:14px 28px;font-size:20px;border:0;border-radius:10px;background:#22c55e;color:#fff;margin:4px;cursor:pointer}
.x{background:#ef4444}.row{display:flex;justify-content:space-between;font-size:26px;padding:10px 16px;margin:6px 0;background:#1e293b;border-radius:10px}
.row b{color:#facc15}.bar{height:10px;background:#334155;border-radius:5px;overflow:hidden}.bar i{display:block;height:100%;background:#facc15}</style></head><body>
<div id=l><h1>Scan to join</h1><div id=qr></div><p id=u style=word-break:break-all></p><h2 id=st></h2><div class=bar><i id=b style=width:0></i></div><br>
<button onclick="act('start')">▶ Start</button><button class=x onclick="act('reset')">Reset</button></div>
<div id=r><h1>🏆 Live Scoreboard (<span id=n>0</span> students)</h1><div id=bd></div></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script>
const K=new URLSearchParams(location.search).get('key')||'';
new QRCode(document.getElementById('qr'),{text:location.origin+'/',width:260,height:260});
document.getElementById('u').textContent=location.origin+'/';
function act(a){if(a==='reset'&&!confirm('Clear all students and scores?'))return;fetch('/api/'+a+'?key='+K,{method:'POST'})}
async function poll(){try{const d=await (await fetch('/api/board?key='+K)).json();
 document.getElementById('n').textContent=d.players.length;
 document.getElementById('st').textContent=d.status==='lobby'?'Waiting to start':d.status==='finished'?'Finished!':'Question '+(d.i+1)+' / '+d.total+'  ⏱ '+Math.ceil(d.left/1000)+'s';
 document.getElementById('b').style.width=(d.left/100)+'%';
 const bd=document.getElementById('bd');bd.innerHTML='';
 d.players.forEach((p,k)=>{const r=document.createElement('div');r.className='row';const a=document.createElement('span'),s=document.createElement('b');
  a.textContent=(k+1)+'. '+p.name+' ('+p.reg+')';s.textContent=p.score;r.append(a,s);bd.appendChild(r)})}catch(e){}setTimeout(poll,800)}
poll();
</script></body></html>`;

const body = req => new Promise(ok => { let b = ''; req.on('data', c => b += c); req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { ok({}); } }); });
const send = (res, o, type) => { res.writeHead(200, { 'Content-Type': type || 'application/json', 'Cache-Control': 'no-store' }); res.end(type ? o : JSON.stringify(o)); };

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), p = u.pathname, host = u.searchParams.get('key') === KEY;
  if (p === '/') return send(res, STUDENT, 'text/html');
  if (p === '/host') return host ? send(res, HOST, 'text/html') : (res.writeHead(403), res.end('Add ?key=YOUR_HOST_KEY'));
  if (p === '/api/join') {
    const b = await body(req), reg = clean(b.reg), name = clean(b.name);
    if (!reg || !name) return send(res, { ok: false });
    S.players[reg] = S.players[reg] ? Object.assign(S.players[reg], { name }) : { name, reg, score: 0, ans: {} };
    return send(res, { ok: true });
  }
  if (p === '/api/state') {
    const me = S.players[clean(u.searchParams.get('reg'))] || { score: 0, ans: {} };
    const r = { status: S.status, i: S.i, total: Q.length, left: left(), score: me.score, a: me.ans[S.i] ?? -1 };
    if (S.status === 'running') r.q = { q: Q[S.i][0], o: Q[S.i][1] };
    return send(res, r);
  }
  if (p === '/api/answer') {
    const b = await body(req), me = S.players[clean(b.reg)];
    if (me && S.status === 'running' && b.q === S.i && me.ans[S.i] === undefined && Date.now() - S.t <= T + 600) {
      me.ans[S.i] = b.a; if (b.a === Q[S.i][2]) me.score++;
    }
    return send(res, { ok: true });
  }
  if (p === '/api/board') {
    if (!host) return send(res, { players: [] });
    const players = Object.values(S.players).map(x => ({ name: x.name, reg: x.reg, score: x.score })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    return send(res, { status: S.status, i: S.i, total: Q.length, left: left(), players });
  }
  if (p === '/api/start' && host) { if (S.status === 'lobby') { S.status = 'running'; S.i = 0; S.t = Date.now(); } return send(res, { ok: true }); }
  if (p === '/api/reset' && host) { reset(); return send(res, { ok: true }); }
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Quiz running on port ' + PORT + ' | Host page: /host?key=' + KEY));
