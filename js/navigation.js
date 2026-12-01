/**
 * What it does: Look up a document element by ID.
 *
 * Inputs: id: Element ID string.
 *
 * Outputs: Matching HTMLElement or null.
 */
const $ = id => document.getElementById(id);
/**
 * What it does: Resolve the active page from the URL hash.
 *
 * Inputs: None; reads the current URL and route table.
 *
 * Outputs: Valid route key, falling back to home.
 */
function route() { const k = location.hash.slice(1); return Object.hasOwn(routes, k) ? k : 'home'; }
/**
 * What it does: Render the active page and attach its interaction handlers.
 *
 * Inputs: None; reads current route and application state.
 *
 * Outputs: No return value; updates the DOM and navigation state.
 */
function render() {
    if (viewer.open)
        viewer.close();
    const k = route();
    main.innerHTML = routes[k]();
    nav.querySelectorAll('a').forEach(
    /**
     * What it does: Mark the current navigation link for accessibility.
     *
     * Inputs: a: Navigation anchor element.
     *
     * Outputs: No return value; updates its aria-current attribute.
     */
    a => a.getAttribute('href') === '#' + k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    localize(main); localizeShell();
}
