"use strict";
const features = [
    ['donations', 'Donation banners', 'Remove fundraising appeals'],
    ['comments', 'Comments & discussions', 'Hide discussion panels'],
    ['rewards', 'Energy points & badges', 'Reduce gamification'],
    ['navigation', 'Header & navigation', 'Hide the global header; keep lesson navigation'],
    ['footer', 'Footer', 'Remove the global footer'],
    ['khanmigo', 'Khanmigo prompts', 'Hide optional AI promotions'],
    ['recommendations', 'Recommendations', 'Hide optional suggested content'],
    ['illustrations', 'Decorative illustrations', 'Hide explicitly decorative images'],
    ['spacing', 'Excessive whitespace', 'Reduce oversized vertical spacing']
];
const defaults = Object.assign({ enabled: true, exerciseWidth: 820 }, Object.fromEntries(features.map(([key]) => [key, true])));
function normalizeWidth(value) {return typeof value==='number'&&Number.isFinite(value)?Math.min(1000,Math.max(560,Math.round(value/20)*20)):820;}
let settings = { ...defaults };
const rules = {
    donations: '[data-testid="donate-banner"],[data-testid="donation-banner"],[data-test-id="donation-banner"],[data-testid="fundraising-banner"],a[href*="/donate"]',
    comments: '[data-testid="discussion"],[data-testid="discussion-panel"],[data-test-id="discussion"],[data-testid="comments-section"],[aria-label="Discussion"],[aria-label="Comments"]',
    rewards: '[data-testid="energy-points"],[data-testid="badge-notification"],[data-testid="energy-points-display"],a[href$="/badges"]',
    navigation: 'body header[role="banner"],body [role="banner"],body > header,#header,[data-testid="global-header"]',
    footer: 'body footer[role="contentinfo"],body [role="contentinfo"],body > footer,#footer,[data-testid="global-footer"]',
    khanmigo: '[data-testid="khanmigo-promo"],[data-testid="khanmigo-banner"],[data-testid="khanmigo-prompt"]',
    recommendations: '[data-testid="recommendations"],[data-testid="recommended-content"],[data-testid="recommended-courses"]',
    illustrations: 'img[alt=""][role="presentation"],img[alt=""][aria-hidden="true"],[data-testid="decorative-illustration"]'
};
const protectedArea = '[role="dialog"],form,[role="math"],.katex,.MathJax,[data-testid*="exercise"],[data-test-id*="exercise"],[data-testid*="question"],[data-testid*="answer"],[data-testid*="hint"],figure,video,canvas,svg';
function safe(el, key) {
    if (el.closest(protectedArea) || el.querySelector('video,canvas,textarea,input,[contenteditable="true"],[role="math"],.katex,[data-testid*="exercise"],[data-testid*="question"]'))
        return false;
    if (key === 'navigation' && el.closest('main,article,[role="main"]'))
        return false;
    if (key === 'illustrations' && el.closest('main,article,[role="main"],button,a'))
        return false;
    return true;
}
function mark(el, key) { if (safe(el, key))
    el.setAttribute('data-km-' + key, ''); }
function scan() {
    markCalculatorUI();
    syncCalculatorProxy();
    syncLogoIcon();
    for (const [key] of features)
        document.querySelectorAll(`[data-km-${key}]`).forEach(el => el.removeAttribute(`data-km-${key}`));
    for (const [key, selector] of Object.entries(rules))
        document.querySelectorAll(selector).forEach(el => mark(el, key));
    // Exact labels only, and only on optional, explicitly delineated interface regions.
    document.querySelectorAll('aside,section,[role="complementary"], [role="region"]').forEach(el => {
        const label = (el.getAttribute('aria-label') || el.querySelector(':scope > h2,:scope > h3,:scope > div > h2')?.textContent || '').trim().toLowerCase();
        if (/^(questions and answers|questions & answers|discussion|comments|community questions)$/.test(label))
            mark(el, 'comments');
        if (/^(recommended for you|recommended courses|you might also like)$/.test(label))
            mark(el, 'recommendations');
        if (/^(support khan academy|donate to khan academy)$/.test(label))
            mark(el, 'donations');
        if (/^(try khanmigo|meet khanmigo)$/.test(label))
            mark(el, 'khanmigo');
    });
}
// Treat malformed stored settings exactly like the popup does.
function readPageSettings(value) {
 const next={...defaults};
 for(const key of ['enabled', ...features.map(([key])=>key)]) {
  if(typeof value?.[key]==='boolean')next[key]=value[key];
 }
 next.exerciseWidth=normalizeWidth(value?.exerciseWidth);
 return next;
}
function apply() {
 document.documentElement.style.setProperty('--km-exercise-width',normalizeWidth(settings.exerciseWidth)+'px');
 for (const [key] of features)
    document.documentElement.toggleAttribute('data-km-enable-' + key, settings.enabled && settings[key]); if (settings.enabled)
    scan(); else {clearTimeout(timer);timer=undefined;syncCalculatorProxy();} }
let timer;
const observer = new MutationObserver(() => { if (!settings.enabled)
    return; clearTimeout(timer); timer = setTimeout(()=>{timer=undefined;if(settings.enabled)scan();}, 100); });
chrome.storage.local.get('settings', data => { settings = readPageSettings(data.settings); apply(); observer.observe(document.body, { childList: true, subtree: true, characterData: true }); });
chrome.storage.onChanged.addListener((changes, area) => { if (area === 'local' && changes.settings) {
    settings = readPageSettings(changes.settings.newValue);
    apply();
} });

/* Mark only exact calculator UI labels, never question text or answer choices. */
function markCalculatorUI() {
 const panel = document.querySelector('[data-testid="content-library-content-panel"]');
 if (!panel || !document.querySelector('[data-testid="exercise-check-answer"]')) return;
 panel.removeAttribute('data-km-calculator-needed');
 panel.querySelectorAll('[data-km-calculator-notice],[data-km-calculator-toggle],[data-km-top-divider]').forEach(el => el.removeAttribute('data-km-calculator-notice'));
 panel.querySelectorAll('[data-km-calculator-toggle],[data-km-top-divider]').forEach(el => {el.removeAttribute('data-km-calculator-toggle');el.removeAttribute('data-km-top-divider');});
 for (const el of panel.querySelectorAll('div,span,p')) {
  if (/^You might need:\s*Calculator$/i.test((el.textContent || '').trim()) && !el.querySelector('button,input,[role="math"],.katex')) {
   el.setAttribute('data-km-calculator-notice','');
   panel.setAttribute('data-km-calculator-needed','');
   const previous = el.previousElementSibling;
   if (previous && previous.matches('hr,[role="separator"]')) previous.setAttribute('data-km-top-divider','');
  }
 }
 for (const el of panel.querySelectorAll('button,[role="button"]')) {
  const label=(el.textContent || '').trim();
  el.toggleAttribute('data-km-calculator-open',/^Hide Calculator$/i.test(label));
  if (/^(Show|Hide) Calculator$/i.test(label)) el.setAttribute('data-km-calculator-toggle','');
 }
 const header = panel.querySelector('header:has([data-testid="content-library-content-title"])');
 const next = header?.nextElementSibling;
 if (next?.matches('hr,[role="separator"]')) next.setAttribute('data-km-top-divider','');
}

/* A body-level proxy avoids the native exercise scroll/zoom stacking context. */
function syncCalculatorProxy() {
 const active = settings.enabled && settings.navigation;
 const panel = document.querySelector('[data-testid="content-library-content-panel"]');
 const native = panel?.querySelector('button[data-km-calculator-toggle]');
 let proxy = document.querySelector('#km-floating-calculator');
 if (!active || !panel || !native || !panel.querySelector('[data-testid="exercise-check-answer"]') && !document.querySelector('[data-testid="exercise-check-answer"]')) {
  proxy?.remove();
  document.querySelectorAll('[data-km-native-calculator]').forEach(el=>el.removeAttribute('data-km-native-calculator'));
  return;
 }
 if (!proxy) {
  proxy=document.createElement('button');
  proxy.id='km-floating-calculator';
  proxy.setAttribute('type','button');
  proxy.addEventListener('click',()=>{
   const target=document.querySelector('[data-testid="content-library-content-panel"] button[data-km-calculator-toggle]');
   if(target && !target.disabled && target.getAttribute('aria-disabled')!=='true'){target.click();requestAnimationFrame(()=>{markCalculatorUI();syncCalculatorProxy();});}
  });
  document.body.appendChild(proxy);
 }
 document.querySelectorAll('[data-km-native-calculator]').forEach(el=>{if(!panel.contains(el)||!el.hasAttribute('data-km-calculator-toggle'))el.removeAttribute('data-km-native-calculator');});
 panel.querySelectorAll('[data-km-calculator-toggle]').forEach(el=>el.setAttribute('data-km-native-calculator',''));
 const label=(native.textContent||'Calculator').trim();
 if(proxy.textContent!==label)proxy.textContent=label;
 // Match the native label's computed typography, including its web font.
 const nativeLabel=native.querySelector('[class*="wb-button-text"],[data-testid$="-inner-label"]') || native;
 const typography=getComputedStyle(nativeLabel);
 for(const property of ['font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-transform','font-feature-settings','font-variation-settings']) {
  proxy.style.setProperty(property,typography.getPropertyValue(property));
 }
 proxy.disabled=native.disabled||native.getAttribute('aria-disabled')==='true';
 proxy.setAttribute('aria-expanded',String(/^Hide Calculator$/i.test(label)));
}
/* Mark only small white-painted shapes in the left icon; wordmark stays navy. */
function syncLogoIcon() {
 const svg=document.querySelector('[data-testid="header-logo"] svg');
 if(!svg)return;
 const rect=svg.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 for(const shape of svg.querySelectorAll('path,circle,ellipse,polygon,rect')){
  const r=shape.getBoundingClientRect();
  const fill=(shape.getAttribute('fill')||'').toLowerCase();
  const white= /^(#fff|#ffffff|white|rgb\(255,\s*255,\s*255\))$/.test(fill);
  const icon=r.width>0&&r.height>0&&r.right<=rect.left+Math.min(rect.height*1.25,rect.width*.25)+1;
  shape.toggleAttribute('data-km-logo-detail',white&&icon);
 }
}
