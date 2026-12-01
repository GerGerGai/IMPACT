/**
 * What it does: Open an approved project photograph in the viewer.
 * Inputs: id: Public photograph identifier.
 * Outputs: Opens the image dialog, if the photograph exists.
 */
function showMedia(id) {
    for (const item of staticMedia) {
        if (item.id !== id) continue;
        $('viewer-title').textContent = translate(item.title);
        $('viewer-description').textContent = translate(item.description);
        const image = document.createElement('img');
        image.src = item.src;
        image.alt = translate(item.title);
        $('viewer-media').replaceChildren(image);
        viewer.showModal();
        break;
    }
}
/**
 * What it does: Close the photograph dialog.
 * Inputs: None.
 * Outputs: Closes the dialog.
 */
function closeViewer() { viewer.close(); }
/**
 * What it does: Release the displayed photograph after closing the viewer.
 * Inputs: None.
 * Outputs: Clears the viewer image.
 */
function clearViewer() { $('viewer-media').replaceChildren(); }
/**
 * What it does: Respond to clicks on project photographs.
 * Inputs: event: Click event from the main content.
 * Outputs: Opens the selected photograph, if any.
 */
function handlePhotoClick(event) {
    const button = event.target.closest('[data-view]');
    if (button) showMedia(button.dataset.view);
}
/**
 * What it does: Toggle the mobile navigation.
 * Inputs: None.
 * Outputs: Updates menu visibility and accessibility state.
 */
function toggleMenu() {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
}
/**
 * What it does: Render a new route and reset mobile navigation.
 * Inputs: None.
 * Outputs: Renders the selected page and moves focus to main content.
 */
function navigate() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    render();
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
}
$('close-viewer').addEventListener('click', closeViewer);
viewer.addEventListener('close', clearViewer);
main.addEventListener('click', handlePhotoClick);
menu.addEventListener('click', toggleMenu);
window.addEventListener('hashchange', navigate);
render();
