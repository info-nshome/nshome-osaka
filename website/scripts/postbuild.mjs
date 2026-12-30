import {readFileSync,writeFileSync,readdirSync} from "node:fs";
import path from "node:path";
const root=path.resolve("out");
const production=process.env.CONTEXT==="production";
const origin="https://nshome-osaka.com";
const html=[];
const collect=dir=>{for(const entry of readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())collect(file);else if(entry.name.endsWith('.html'))html.push(file);}};
collect(root);
const urls=[];
for(const file of html){
 const relative=path.relative(root,file).replaceAll(path.sep,'/');
 if(relative.startsWith('_next/')||relative.startsWith('google'))continue;
 const route='/'+relative.replace(/index\.html$/,'').replace(/\.html$/,'');
 const excluded=relative==='blog-closed.html'||relative.startsWith('blog/')||relative==='__forms.html'||relative==='404.html'||route==='/contact/thanks'||relative.startsWith('_not-found');
 let content=readFileSync(file,'utf8');
 if(!excluded&&!content.includes('rel="canonical"'))content=content.replace('</head>',`<link rel="canonical" href="${origin}${route}"/></head>`);
 if(!production){content=content.replace(/<meta[^>]+name="robots"[^>]*>/g,'');content=content.replace('</head>','<meta name="robots" content="noindex, nofollow"/></head>');}
 writeFileSync(file,content);
 if(!excluded)urls.push(origin+route);
}
writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>`<url><loc>${url}</loc></url>`).join('')+'</urlset>\n');
writeFileSync(path.join(root,'robots.txt'),production?`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
writeFileSync(path.join(root,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n${production?'':'  X-Robots-Tag: noindex, nofollow\n'}`);
console.log(`静的ページ確認：${html.length}件／検索公開：${production}`);
