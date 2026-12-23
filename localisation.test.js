"use strict";
// Dependency-free execution of the localisation script with representative DOM nodes.
const assert=require("node:assert/strict"),vm=require("vm"),fs=require("fs");
const source=fs.readFileSync("iacle-assets/localisation.js","utf8");
class Text {
 constructor(v,parent){this.nodeType=3;this.nodeValue=v;this.parentElement=parent}
}
class Element {
 constructor(tag){this.nodeType=1;this.tag=tag;this.childNodes=[];this.attrs={};this.events={}}
 set textContent(s){this.childNodes=[new Text(s,this)]}
 get textContent(){return this.childNodes.map(n=>n.nodeType===3?n.nodeValue:n.textContent).join("")}
 closest(s){return this.tag==="select"||this.tag==="option"||this.tag==="script"||this.tag==="style"?this:null}
 append(...nodes){this.childNodes.push(...nodes)}
 getAttribute(a){return this.attrs[a]||null}
 setAttribute(a,v){this.attrs[a]=v}
 addEventListener(event,fn){this.events[event]=fn}
 before(node){this.beforeNode=node}
 after(node){this.afterNode=node}
 querySelectorAll(){return this.childNodes.filter(n=>n.tag==="a")}
}
const expected={"en":"Ocular refraction","es":"Refracción ocular","id":"Refraksi okular","zh-Hans":"眼屈光度","ko":"안구 굴절력","ja":"眼屈折度"};
for(const [lang,word] of Object.entries(expected)){
 const body=new Element("body"),nav=new Element("nav"),link=new Element("a"),heading=new Element("h2");
 link.href="https://example.test/iacle/index.html";link.textContent="Ocular refraction";nav.append(link);heading.textContent="Our mission";body.append(nav,heading);
 const location={href:"https://example.test/iacle/about.html?lang="+lang,search:"?lang="+lang},stored={};
 const document={title:"About IACLE · Contact Lens Calculator",readyState:"complete",documentElement:{lang:"en"},body,querySelector:()=>nav,createElement:tag=>new Element(tag)};
 vm.runInNewContext(source,{document,location,URL,URLSearchParams,localStorage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},Node:{TEXT_NODE:3,ELEMENT_NODE:1},MutationObserver:class{observe(){}}});
 assert.equal(link.textContent,word);assert.equal(document.documentElement.lang,lang);
 assert.equal(new URL(link.href).searchParams.get("lang"),lang);
 assert.equal(nav.beforeNode.childNodes[1].childNodes.length,6);
 assert.equal(nav.beforeNode.childNodes[1].value,lang);
 assert.equal(stored["iacle-language"],lang);
 assert.equal(heading.textContent==="Our mission",lang==="en");
 if(lang!=="en")assert.ok(nav.beforeNode.afterNode.textContent.length>0);
}
const rows=source.split('const rows=`')[1].split('`;')[0].split("\n");
assert.ok(rows.length>100);
for(const row of rows){const cols=row.split("\t");assert.equal(cols.length,6,row);assert.ok(cols.every(Boolean))}
console.log("PASS: six languages, selector, route persistence, About heading, translated preview notice, complete dictionary rows.");
