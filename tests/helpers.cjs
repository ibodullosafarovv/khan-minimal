const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const json = name => JSON.parse(read(name));
// Both classic-script bundles include the shared settings before page initialization.
function loadShared(bundle) {
  const source = read('extension/' + bundle + '.js');
  const boundary = source.indexOf(bundle === 'popup' ? 'let current =' : 'let settings =');
  if (boundary < 0) throw new Error('Shared settings boundary missing in ' + bundle);
  return vm.runInNewContext(source.slice(0, boundary) + '\n({features, defaults, normalizeWidth});');
}
module.exports = { root, read, json, loadShared };
