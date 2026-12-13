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
let current = { ...defaults };
const root = document.querySelector('#features');
const master = document.querySelector('#master');
function save() { chrome.storage.local.set({ settings: { ...current } }); render(); }
function render() { master.checked = current.enabled; root.classList.toggle('inactive', !current.enabled); for (const [key] of features) {
    const input = document.getElementById(key);
    input.checked = current[key];
    input.disabled = !current.enabled;
} document.querySelector('#count').textContent = current.enabled ? `${features.filter(([k]) => current[k]).length} of ${features.length} filters active` : 'Original interface restored'; }
for (const [key, name, desc] of features) {
    const label = document.createElement('label');
    label.className = 'feature';
    const copy = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = name;
    const sub = document.createElement('small');
    sub.textContent = desc;
    copy.append(title, sub);
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = key;
    input.addEventListener('change', () => { current[key] = input.checked; save(); });
    const slider = document.createElement('span');
    slider.className = 'switch';
    label.append(copy, input, slider);
    root.append(label);
}
master.addEventListener('change', () => { current.enabled = master.checked; save(); });
document.querySelector('#reset').addEventListener('click', () => { current = { ...defaults }; save(); });
chrome.storage.local.get('settings', data => { current = { ...defaults, ...data.settings }; render(); });
