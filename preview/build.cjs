const fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const root=path.resolve(__dirname,'..'),req=createRequire(path.join(root,'frontend/package.json'));
async function main(){
 const esbuild=req('esbuild'),postcss=req('postcss'),tailwind=req('@tailwindcss/postcss');
 const dist=path.join(__dirname,'dist');fs.mkdirSync(dist,{recursive:true});
 await esbuild.build({entryPoints:[path.join(__dirname,'main.tsx')],bundle:true,platform:'browser',format:'iife',jsx:'automatic',minify:true,outfile:path.join(dist,'app.js'),nodePaths:[path.join(root,'frontend/node_modules')],alias:{'next/link':path.join(__dirname,'Link.tsx'),'@/lib/api':path.join(__dirname,'fixtures.ts'),'next/navigation':path.join(__dirname,'NavigationStub.ts'),'@/contexts/AuthContext':path.join(__dirname,'AuthStub.tsx'),'@/contexts/UIPreferencesContext':path.join(root,'frontend/src/contexts/UIPreferencesContext.tsx'),'@/components/SettingsModal':path.join(__dirname,'DisabledModal.tsx'),'@/components/SyncModal':path.join(__dirname,'DisabledModal.tsx')},define:{'process.env.NODE_ENV':'"production"'}});
 const css=path.join(__dirname,'style.css'),result=await postcss([tailwind({base:__dirname})]).process(fs.readFileSync(css,'utf8'),{from:css,to:path.join(dist,'app.css')});fs.writeFileSync(path.join(dist,'app.css'),result.css);
 for(const name of ['theoffice_logo_square.png','theoffice_logo_wide.png'])fs.copyFileSync(path.join(root,'frontend/public',name),path.join(dist,name));
 fs.writeFileSync(path.join(dist,'index.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>TheOffice V0.8 · Preview</title><link rel="stylesheet" href="/app.css"></head><body><div id="root"></div><script defer src="/app.js"></script></body></html>');
}
main().catch(e=>{console.error(e);process.exit(1)});
