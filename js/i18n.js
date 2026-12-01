const dictionaries = { en: EN, fr: FR, sw: SW };
/**
 * What it does: Read a browser preference without failing on restricted storage.
 * Inputs: key: Preference key; fallback: Default value.
 * Outputs: Saved string or fallback.
 */
function readPreference(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
/**
 * What it does: Persist a browser preference where storage is available.
 * Inputs: key: Preference key; value: String to save.
 * Outputs: No return value; attempts to save the preference.
 */
function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Preferences remain available for the current session. */ }
}
let language = readPreference('impact-language', 'en');
if (!Object.hasOwn(dictionaries, language)) language = 'en';
const originalTexts = new WeakMap();
const originalAttributes = new WeakMap();
/**
 * What it does: Find the selected translation of an English interface string.
 * Inputs: text: English source string.
 * Outputs: Translated string or English fallback.
 */
function translate(text) {
    const dictionary = dictionaries[language];
    if (Object.hasOwn(dictionary, text)) return dictionary[text];
    return text;
}
/**
 * What it does: Localize interface text and accessibility attributes while preserving original user content and option values.
 * Inputs: root: DOM subtree to translate.
 * Outputs: No return value; updates the subtree in place.
 */
function localize(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (node.parentElement.closest('[data-original], textarea, script, style, #language, #viewer-title, #viewer-description')) continue;
        if (!originalTexts.has(node)) originalTexts.set(node, node.nodeValue);
        const original = originalTexts.get(node), trimmed = original.trim();
        if (trimmed) node.nodeValue = original.replace(trimmed, translate(trimmed));
    }
    for (const el of root.querySelectorAll('[aria-label], [placeholder]')) {
        if (el.closest('[data-original]')) continue;
        if (!originalAttributes.has(el)) originalAttributes.set(el, {});
        const originals = originalAttributes.get(el);
        for (const attr of ['aria-label', 'placeholder']) {
            if (!el.hasAttribute(attr)) continue;
            if (!Object.hasOwn(originals, attr)) originals[attr] = el.getAttribute(attr);
            el.setAttribute(attr, translate(originals[attr]));
        }
    }
}
/**
 * What it does: Localize persistent header, footer, viewer and browser metadata.
 * Inputs: None; reads current language.
 * Outputs: Updates shell text, document language and title.
 */
function localizeShell() {
    document.documentElement.lang = language;
    document.title = translate('IMPACT — Opportunity through education');
    $('language').value = language;
    localize(document.querySelector('header'));
    localize(document.querySelector('footer'));
    localize(viewer);
    document.querySelector('.skip').textContent = translate('Skip to content');
}
/**
 * What it does: Change the website language and redraw the current page.
 * Inputs: e: Language selection event.
 * Outputs: Stores the preference and refreshes localized UI.
 */
function changeLanguage(e) {
    language = Object.hasOwn(dictionaries, e.target.value) ? e.target.value : 'en';
    savePreference('impact-language', language);
    render();
}
document.getElementById('language').addEventListener('change', changeLanguage);
