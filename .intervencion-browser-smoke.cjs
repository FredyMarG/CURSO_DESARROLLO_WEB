const fs=require('node:fs/promises'), path=require('node:path'), os=require('node:os'), http=require('node:http');
const {spawn}=require('node:child_process'), assert=require('node:assert/strict');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'curso-browser-'));
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost');
  const rel=decodeURIComponent(url.pathname).slice('/curso/'.length)||'index.html';
  try {
   const file=path.resolve(rel);
   if (!file.startsWith(process.cwd()+path.sep)) throw Error('ruta');
   const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json','.md':'text/plain; charset=utf-8'};
   res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
   res.end(await fs.readFile(file));
  } catch {res.writeHead(404);res.end();}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/curso/';
 const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{stdio:'ignore',windowsHide:true});
 let ws;
 console.log('servidor listo',base);
 try {
  let port;
  for(let i=0;i<80&&!port;i++){try {port=(await fs.readFile(path.join(dir,'DevToolsActivePort'),'utf8')).split('\n')[0];}catch{await delay(100)}}
  assert.ok(port,'Chrome CDP'); console.log('chrome listo',port);
  const pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true});setTimeout(()=>j(Error('socket timeout')),6000).unref();});
  const waiting=new Map(), exceptions=[], missing=[], consoleErrors=[], externalFailures=[];
  let id=0;
  ws.addEventListener('message',e=>{
   const m=JSON.parse(e.data);
   if(m.id){const [r,j]=waiting.get(m.id)||[]; waiting.delete(m.id); if(m.error) j?.(m.error); else r?.(m.result);}
   if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
   if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')consoleErrors.push(m.params.args.map(a=>a.value||a.description).join(' '));
   if(m.method==='Network.responseReceived'&&m.params.response.url.startsWith(base)&&m.params.response.status>=400)missing.push(m.params.response.url);
   if(m.method==='Log.entryAdded'&&m.params.entry.url?.startsWith('https:')&&m.params.entry.level==='error')externalFailures.push(m.params.entry.url);
  });
  const c=(method,params={})=>new Promise((r,j)=>{const n=++id;waiting.set(n,[r,j]);ws.send(JSON.stringify({id:n,method,params}));setTimeout(()=>{if(waiting.delete(n)) j(Error('CDP timeout: '+method));},8000).unref();});
  const ev=async expression=>{const result=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);return result.result.value;};
  const until=async expression=>{for(let i=0;i<65;i++){try{if(await ev(expression))return;}catch{} await delay(100);}throw Error('No se cumplio: '+expression);};
  const go=async relative=>{const url=base+encodeURI(relative);console.log('visitando',relative); await c('Page.navigate',{url});await until('document.readyState === "complete" && location.href === '+JSON.stringify(url));};
  await Promise.all(['Page.enable','Runtime.enable','Network.enable','Log.enable'].map(m=>c(m)));
  await go('index.html');
  await until('document.querySelectorAll("#portalContent a").length > 100');
  for(const width of [320,375,768,1024,1440]){
   await c('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false});
   assert.ok(await ev('document.documentElement.scrollWidth <= innerWidth + 1'),'portal overflow '+width);
  }
  await ev('document.querySelector("[data-filter=ejercicios]").click()');
  await until('document.querySelectorAll("#portalContent a").length > 0');
  assert.ok(await ev('Array.from(document.querySelectorAll("#portalContent a")).some(a=>a.href.includes("Ejercicios")||a.href.includes("EJERCICIOS"))'));
  await ev('document.querySelector("[data-filter=proyectos]").click()');
  await until('Array.from(document.querySelectorAll("#portalContent a")).some(a=>/PROYECTOS/i.test(a.href))');
  await ev('document.querySelector("[data-filter=junior]").click()');
  await until('Array.from(document.querySelectorAll("#portalContent a")).some(a=>a.href.includes("JUNIOR"))');
  await ev('document.querySelector("[data-filter=all]").click(); const q=document.getElementById("searchInput"); q.value="Flexbox"; q.dispatchEvent(new Event("input",{bubbles:true}));');
  await until('document.querySelectorAll("#portalContent a").length < 40 && document.querySelectorAll("#portalContent a").length > 0');
  await go('HTML y CSS/Documentacion/index.html');
  await until('document.querySelector("#docContent h2") && document.querySelector("#docList [data-file], #docList button, #docList a")');
  await go('HTML y CSS/06. Flexbox/index.html');
  await until('Array.from(document.querySelectorAll("a")).some(a=>a.textContent.includes("Anterior")) && Array.from(document.querySelectorAll("a")).some(a=>a.textContent.includes("Siguiente"))');
  await go('JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/EJERCICIOS/1 Helados y Precios/index.html');
  await until('window.CursoProgress && document.querySelector("[data-progress-state]")');
  await ev('window.CursoProgress.setItemState(decodeURIComponent(location.pathname),"practicando")');
  await c('Page.reload');
  await until('document.querySelector("[data-progress-state]")?.value === "practicando"');
  await go('JAVASCRIPT/PROYECTOS/Tablero Kanban/index.html');
  await until('document.querySelector("h1")');
  await delay(250);
  console.log(JSON.stringify({responsive:[320,375,768,1024,1440],search:true,filters:true,docs:true,navigation:true,progressReload:true,project:true,exceptions,missing,consoleErrors,externalFailures},null,2));
  assert.deepEqual(exceptions,[]);
  assert.deepEqual(missing,[]);
  assert.deepEqual(consoleErrors,[]);
 }finally{
  ws?.close();
  chrome.kill();
  server.close();
  await delay(400);
  await fs.rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:150}).catch(()=>{});
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
