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
const defaults = Object.assign({ enabled: true }, Object.fromEntries(features.map(([key]) => [key, true])));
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
function apply() { for (const [key] of features)
    document.documentElement.toggleAttribute('data-km-enable-' + key, settings.enabled && settings[key]); if (settings.enabled)
    scan(); }
let timer;
const observer = new MutationObserver(() => { if (!settings.enabled)
    return; clearTimeout(timer); timer = setTimeout(scan, 100); });
chrome.storage.local.get('settings', data => { settings = { ...defaults, ...data.settings }; apply(); observer.observe(document.body, { childList: true, subtree: true }); });
chrome.storage.onChanged.addListener((changes, area) => { if (area === 'local' && changes.settings) {
    settings = { ...defaults, ...changes.settings.newValue };
    apply();
} });
