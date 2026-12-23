const test=require('node:test');
const assert=require('node:assert/strict');
const {read}=require('./helpers.cjs');
const css=read('extension/content.css');
test('native calculator hiding depends on both focus and mounted proxy',()=>{
 const matches=[...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(m=>m[1].includes('[data-km-native-calculator]')&&/display:\s*none/.test(m[2]));
 assert.equal(matches.length,1);
 assert.match(matches[0][1],/data-km-enable-navigation/);
 assert.match(matches[0][1],/:has\(#km-floating-calculator\)/);
});
test('proxy is independently positioned and retains keyboard focus styling',()=>{
 assert.match(css,/#km-floating-calculator\s*\{\s*display:\s*none/);
 assert.match(css,/#km-floating-calculator:focus-visible\s*\{/);
});
