const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'public');
const types = {'.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.avif':'image/avif', '.html':'text/html'};
http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost');
  const file = url.pathname==='/' ? path.join(__dirname,'index.html') : path.resolve(root,'.'+url.pathname);
  if(url.pathname!=='/' && !file.startsWith(root+path.sep)) return res.writeHead(403).end();
  fs.readFile(file,(err,data)=>{
    if(err) return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  });
}).listen(4190,'127.0.0.1',()=>console.log('http://127.0.0.1:4190/'));
