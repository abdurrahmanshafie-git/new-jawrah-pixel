import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { serviceLandingPages } from '../src/data/serviceLandingPages.ts';
import { blogEntries, projectEntries } from './seo-content.js';
const origin='https://www.jawrahpixel.com';
const routes=['/',...serviceLandingPages.map(p=>p.route),...blogEntries.map(({region,post})=>`/${region}/blog/${post.slug}`),...projectEntries.map(({region,project})=>`/${region}/case-studies/${project.slug}`)];
assert.equal(new Set(routes).size,routes.length,'Duplicate generated canonical routes');
for(const route of routes){
 const file=route==='/'?'dist/index.html':path.join('dist',route.slice(1)+'.html');
 const html=fs.readFileSync(file,'utf8');
 assert(html.includes('rel="canonical" href="'+origin+route+'"'),'Canonical mismatch: '+route);
 assert(/<h1>[^<]+<\/h1>/.test(html),'Missing crawlable H1: '+route);
 assert(/<meta name="description" content="[^"]+"/.test(html),'Missing description: '+route);
 for(const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
}
console.log('SEO quality checks passed for '+routes.length+' generated canonical routes.');
