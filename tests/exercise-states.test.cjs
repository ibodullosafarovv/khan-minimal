const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const css = read('extension/content.css');

test('release metadata includes the visible popup version', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  const pkg = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(pkg.version, manifest.version);
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.packages[''].version, manifest.version);
  assert.equal(read('extension/popup.html').match(/class="version">([^<]+)/)[1], manifest.version);
});

test('footer control CSS does not force fixed positions or visible display', () => {
  const block = css.slice(css.indexOf('/* One footer treatment'), css.indexOf('/* Calculator access stays native; retain'));
  assert.match(block, /border-radius: var\(--km-control-radius, 999px\) !important/);
  assert.match(block, /transition-property: background-color,color,border-color,box-shadow,opacity !important/);
  assert.doesNotMatch(block, /position:\s*fixed|display:\s*(?:flex|inline-flex)\s*!important|pointer-events:\s*none/);
});

const chrome = [process.env.CHROME_BIN, 'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'].filter(Boolean)
  .find(bin => spawnSync(bin, ['--version'], { encoding: 'utf8', timeout: 5000 }).status === 0);

test('exercise footer stays rounded through submit, feedback, retry and pause in Chromium', { skip: chrome ? false : 'No Chromium executable available' }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'km-exercise-'));
  try {
    const fixture = path.join(dir, 'exercise.html');
    fs.writeFileSync(fixture, `<!doctype html><html data-km-enable-navigation data-km-enable-spacing><head><meta charset="utf-8">
      <style>
      *{box-sizing:border-box}body{margin:0;font:16px Arial;color:#102449;background:white}
      #shell{display:flex}aside{width:240px}button{border-radius:2px;transition:all 1s;min-height:32px;padding:8px 16px;border:1px solid #aaa}
      button:active{border-radius:0!important}button[hidden]{display:none}
      [data-testid="content-library-content-panel"]{min-height:100vh;display:flex;flex-direction:column}
      .exercise-chrome-content-for-mobile-zoom{flex:1;min-height:200px}
      [data-testid="content-library-footer"]{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:16px;background:#eee}
      [data-testid="progress-wrapper"]{display:flex;flex-wrap:wrap}
      [role="alert"]{background:#e7f6e9;padding:12px;flex:1 0 100%}
      </style><style>${css}</style></head>
      <body><div id="shell"><aside id="sidebar"><div data-testid="learnable-content-cells">Lessons</div></aside>
      <main data-testid="content-panel-wrapper"><section data-testid="content-library-content-panel">
      <div class="exercise-chrome-content-for-mobile-zoom"><div><div class="framework-perseus">Solve 2 + 2.</div><button data-km-native-calculator id="native">Show Calculator</button></div></div>
      <footer data-testid="content-library-footer"><button data-testid="start-over-button">Reset</button><div data-testid="progress-wrapper">1 / 5</div>
      <button hidden id="skip" data-testid="exercise-skip-button">Skip</button><button id="action" data-testid="exercise-check-answer">Check</button></footer>
      </section></main></div><button id="km-floating-calculator">Show Calculator</button>
      <pre id="result">PENDING</pre><script>
      const q=s=>document.querySelector(s), check=(condition,label)=>{if(!condition)throw Error(label)};
      const style=e=>getComputedStyle(e), footer=q('footer'), sidebar=q('#sidebar'), action=q('#action');
      const rounded=e=>parseFloat(style(e).borderTopLeftRadius)>30;
      const tests=()=>{
        check(rounded(action),'Check shape');
        check(!style(action).transitionProperty.includes('all')&&!style(action).transitionProperty.includes('radius'),'No shape animation');
        check(style(q('#skip')).display==='none','Hidden Skip remains hidden');
        check(style(sidebar).display==='none','Sidebar removed');
        check(style(action).position!=='fixed','Check is in native flow');
        const zoom=style(q('[data-testid="content-library-content-panel"]')).zoom;
        action.disabled=true;check(rounded(action),'Disabled Check shape');
        action.outerHTML='<button id="action" data-testid="new-native-continue-id">Continue to next question</button>';
        const next=q('#action');check(rounded(next),'New Next button shape');
        const alert=document.createElement('div');alert.setAttribute('role','alert');alert.innerHTML='Correct! <a href="#details">Explanation</a>';
        footer.prepend(alert);
        check(style(alert).backgroundColor==='rgb(231, 246, 233)','Feedback color preserved');
        check(style(alert.querySelector('a')).pointerEvents==='auto','Feedback link interactive');
        check(style(q('[data-testid="content-library-content-panel"]')).zoom===zoom,'Stable question zoom');
        check(style(sidebar).display==='none','Sidebar stays hidden during feedback');
        check(next.getBoundingClientRect().right<=innerWidth+1,'Next button fits viewport');
        next.removeAttribute('data-testid');next.textContent='Try again';check(rounded(next),'Retry shape');
        if(innerWidth<1100){check(style(q('#km-floating-calculator')).display==='none','No narrow proxy');check(style(q('#native')).display!=='none','Native calculator available')}
        next.style.transition='none';
        document.documentElement.removeAttribute('data-km-enable-navigation');
        check(style(sidebar).display!=='none','Pause restores sidebar');check(!rounded(next),'Pause restores native shape');
      };
      try{tests();q('#result').textContent='KM_PASS'}catch(e){q('#result').textContent='KM_FAIL '+e.message}
      </script></body></html>`);
    for (const width of [420, 900, 1440]) {
      const r = spawnSync(chrome, ['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking',`--user-data-dir=${path.join(dir, String(width))}`,`--window-size=${width},850`,'--dump-dom',`file://${fixture}`], { encoding:'utf8', timeout:30000, maxBuffer: 2*1024*1024 });
      assert.equal(r.status, 0, r.error?.message || r.stderr);
      assert.match(r.stdout, /<pre id="result">KM_PASS<\/pre>/, r.stdout.match(/<pre id="result">.*?<\/pre>/)?.[0] || 'Missing test result');
    }
  } finally { fs.rmSync(dir, { recursive:true, force:true }); }
});
