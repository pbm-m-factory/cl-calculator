"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

for (const page of ["rigid-lens-simulator.html", "iacle/rigid-lens-simulator.html"]) {
  const html = fs.readFileSync(page, "utf8");
  const source = html.match(/<script>\s*("use strict";[\s\S]*?)<\/script>/)[1];
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      textContent: "", handlers: {},
      appendChild(){},
      addEventListener(type, handler){this.handlers[type] = handler;},
      set innerHTML(markup) {
        const [, key, min, max, step] = markup.match(/<input id="([^"]+)" type="range" min="([^"]+)" max="([^"]+)" step="([^"]+)"/);
        const input = element(key);
        Object.assign(input, {min: +min, max: +max, step: +step});
        let value = (input.min + input.max) / 2;
        Object.defineProperty(input, "value", {
          configurable: true,
          get(){return String(value);},
          set(v){
            const n = Math.max(this.min, Math.min(this.max, Number(v)));
            value = +(this.min + Math.round((n-this.min)/this.step)*this.step).toFixed(8);
          }
        });
      }
    });
    return elements.get(id);
  }
  const ctx = vm.createContext({document:{getElementById:element,createElement:()=>element(Symbol())}});
  const setup = source.slice(0,source.indexOf('$("fitFlat").onclick'));
  const update = source.match(/^function updateUI\(\).*$/m)[0];
  const optics = source.match(/^function tearPowers\(q=p\).*$/m)[0];
  const sag = source.match(/^function corneaSag\(x,y\).*$/m)[0];
  vm.runInContext(setup + "\n" + update + "\n" + optics + "\n" + sag + "\nfunction redraw(){updateUI()}\nupdateUI();", ctx);
  const flat = element("flat"), steep = element("steep");
  assert.deepEqual([flat.min,flat.max,flat.step], [6.5,9,.05], page);
  assert.deepEqual([flat.min,flat.max,flat.step], [steep.min,steep.max,steep.step], page);
  function set(el, value){ el.value = value; el.handlers.input(); }
  function checkEqual(value){
    assert.equal(+flat.value,value,page);
    assert.equal(+steep.value,value,page);
    assert.equal(element("flatVal").textContent,element("steepVal").textContent,page);
    assert.equal((+flat.value-flat.min)/(flat.max-flat.min),(+steep.value-steep.min)/(steep.max-steep.min),page);
    assert.equal(vm.runInContext("tearPowers().flat-tearPowers().steep",ctx),0,page);
    assert.ok(Math.abs(vm.runInContext("corneaSag(3,0)-corneaSag(0,3)",ctx))<1e-12,page);
  }
  set(steep,7.8); checkEqual(7.8); // Craig's reported case
  set(flat,6.5); checkEqual(6.5); // crossing in either direction
  set(steep,9); checkEqual(9);
  set(steep,7.5); assert.equal(+flat.value,9); assert.equal(+steep.value,7.5);
  for(let i=0;i<=50;i++){
    const v=+(6.5+i*.05).toFixed(2);
    set(flat,v); set(steep,v); checkEqual(v);
  }
  console.log("PASS:",page,"equal slider scales, all 51 equal-radius steps, crossed-radius handling, spherical geometry and zero tear cylinder");
}
