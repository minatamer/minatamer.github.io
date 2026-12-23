// A loopback-only preview of the compiled static export.
import {createServer} from 'node:http'
import {createReadStream,existsSync,statSync} from 'node:fs'
import {resolve,join,extname,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../out/',import.meta.url))
const port=Number(process.env.PORT || 31741)
if(!existsSync(join(root,'index.html'))) throw Error('Build first with npm run build')
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.txt':'text/plain; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.xml':'application/xml'}
createServer((req,res)=>{
  if(req.method!=='GET'&&req.method!=='HEAD') return res.writeHead(405).end()
  let name
  try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
  catch {return res.writeHead(400).end()}
  if(/[\x00-\x1f\\:]/.test(name)) return res.writeHead(400).end()
  let file=resolve(root,'.'+name)
  if(file!==resolve(root)&&!file.startsWith(resolve(root)+sep)) return res.writeHead(403).end()
  if(statSync(file,{throwIfNoEntry:false})?.isDirectory()) file=join(file,'index.html')
  if(!statSync(file,{throwIfNoEntry:false})?.isFile()) {
    res.statusCode=404
    file=join(root,'404.html')
  }
  if(file===join(root,'Mina-Tamer-CV.pdf')){
    res.setHeader('Content-Type','application/pdf')
    res.setHeader('Content-Disposition','attachment; filename="Mina-Tamer-CV.pdf"')
    res.setHeader('Content-Length',statSync(file).size)
  }else res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream')
  res.setHeader('Cache-Control','no-store')
  if(req.method==='HEAD') return res.end()
  createReadStream(file).on('error',()=>res.destroy()).pipe(res)
}).listen(port,'127.0.0.1',()=>console.log('Mina Tamer · http://127.0.0.1:'+port+'/'))
