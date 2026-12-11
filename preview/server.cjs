const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const map={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','application/javascript'],'/app.css':['app.css','text/css'],'/theoffice_logo_square.png':['theoffice_logo_square.png','image/png'],'/theoffice_logo_wide.png':['theoffice_logo_wide.png','image/png']};
for(const [file] of Object.values(map))if(!fs.existsSync(path.join(__dirname,'dist',file)))throw Error('Preview build missing '+file);
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('Cache-Control','no-store');
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end('Read-only preview')}
 if(url.pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({status:'ok',mode:'synthetic-only'}))}
 const entry=Object.hasOwn(map,url.pathname)?map[url.pathname]:null;if(!entry){res.writeHead(404);return res.end('Not available in synthetic preview')}
 res.writeHead(200,{'Content-Type':entry[1]});if(req.method==='HEAD')return res.end();fs.createReadStream(path.join(__dirname,'dist',entry[0])).pipe(res);
}).listen(process.env.PORT||10000,'0.0.0.0');
