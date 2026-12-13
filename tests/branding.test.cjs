const test = require('node:test');
const assert = require('node:assert/strict');
const {read} = require('./helpers.cjs');

for (const [file, viewBox] of [['assets/logo.svg','0 0 128 128'],['assets/readme-hero.svg','0 0 960 320']]) {
  test(file + ' is self-contained and accessible', () => {
    const svg = read(file);
    assert.ok(svg.includes('viewBox="' + viewBox + '"'));
    assert.match(svg, /<title id="title">/);
    assert.match(svg, /<desc id="desc">/);
    assert.doesNotMatch(svg, /<script|<foreignObject|(?:href|src)="https?:/i);
  });
}
