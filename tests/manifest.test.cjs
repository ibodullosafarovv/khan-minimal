const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { root, json, read } = require('./helpers.cjs');
const manifest = json('extension/manifest.json');
test('manifest targets Chrome MV3', () => assert.equal(manifest.manifest_version,3));
test('only storage permission is requested', () => assert.deepEqual(manifest.permissions,['storage']));
test('content scripts stay on Khan Academy HTTPS origins', () => {
  const expected = ['https://khanacademy.org/*','https://www.khanacademy.org/*'];
  for (const script of manifest.content_scripts) assert.deepEqual([...script.matches].sort(),expected);
});
test('no background or broad host permissions', () => {
  assert.equal(manifest.background,undefined);
  assert.equal(manifest.host_permissions,undefined);
});
const assets = new Set([manifest.action.default_popup,...Object.values(manifest.icons),...Object.values(manifest.action.default_icon),...manifest.content_scripts.flatMap(s=>[...s.js,...s.css])]);
for(const asset of assets) test('manifest asset exists: '+asset, () => assert.ok(fs.statSync(path.join(root,'extension',asset)).isFile()));
for(const [size, asset] of Object.entries(manifest.icons)) test('PNG icon dimensions: '+size, () => {
  const bytes=fs.readFileSync(path.join(root,'extension',asset));
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16),Number(size));
  assert.equal(bytes.readUInt32BE(20),Number(size));
});
test('popup script and stylesheet are present', () => {
  const html=read('extension/popup.html');
  assert.match(html,/src="popup\.js"/);
  assert.match(html,/href="popup\.css"/);
});
