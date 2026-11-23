import test from 'node:test';import assert from 'node:assert/strict';
test('La aplicación arranca, navega y presenta cálculos en castellano sin errores de renderizado',async()=>{
 const saved=new Map(),handlers={};const root={innerHTML:'',addEventListener(event,fn){handlers[event]=fn;}};
 const fakeBody={dataset:{theme:'claro'},appendChild(){}};
 globalThis.localStorage={getItem(k){return saved.get(k)||null;},setItem(k,v){saved.set(k,v);}};
 globalThis.document={body:fakeBody,getElementById(k){return k==='app'?root:null;},querySelector(){return null;},createElement(){return {setAttribute(){},remove(){},textContent:''};}};
 globalThis.location={hash:'#inicio',protocol:'file:'};
 const win={listeners:{},addEventListener(name,fn){this.listeners[name]=fn;},scrollTo(){},confirm(){return true;},print(){}};globalThis.window=win;
 await import('../js/app.js');
 assert.match(root.innerHTML,/La tecnología se comprende resolviendo/);
 location.hash='#bloques';win.listeners.hashchange();assert.match(root.innerHTML,/Diagramas de equilibrio/);assert.match(root.innerHTML,/corriente alterna/i);
 location.hash='#herramienta/bases';win.listeners.hashchange();assert.match(root.innerHTML,/Número entero/);
 handlers.submit({target:{id:'calculator-form'},preventDefault(){}});assert.match(root.innerHTML,/10101101/);assert.match(root.innerHTML,/Procedimiento paso a paso/);
 location.hash='#herramienta/karnaugh';win.listeners.hashchange();handlers.submit({target:{id:'calculator-form'},preventDefault(){}});assert.match(root.innerHTML,/F = C/);assert.match(root.innerHTML,/Mapa de Karnaugh/);
 location.hash='#herramienta/poleas';win.listeners.hashchange();handlers.submit({target:{id:'calculator-form'},preventDefault(){}});assert.match(root.innerHTML,/480/);assert.match(root.innerHTML,/rpm/);
 location.hash='#bloque/2/calculadoras';win.listeners.hashchange();assert.match(root.innerHTML,/Biestables RS/);
 location.hash='#ajustes';win.listeners.hashchange();assert.match(root.innerHTML,/Copia de seguridad local/);
 location.hash='#ejercicios';win.listeners.hashchange();assert.match(root.innerHTML,/Ejercicios autocorregibles/);
});
