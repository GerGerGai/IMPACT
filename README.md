# IMPACT V1.11 — Public Website

A static, multilingual website for the IMPACT initiative.

## Run locally

Open Terminal in this folder and run `python3 -m http.server 8007 --bind 127.0.0.1`. Open `http://127.0.0.1:8007`.

## Public and private files

This directory contains only the public website, selected project photographs and public-facing content. There is no public archive or management route, no connection to IndexedDB and no automatic publication of private records. Keep the V1.9 archive workspace and all original documents separately on your computer. To access existing browser data, use the original browser and port or restore a backup in that local workspace. Do not deploy the V1.9 archive, original financial PDF, or any backup files.

Public photos can still be saved by visitors through browser tools even without a download button. Confirm appropriate publication permission before deployment.

## Publish with GitHub Pages

1. Create a new public GitHub repository for the initiative.
2. Upload the contents of this folder (not the enclosing folder or ZIP), including `index.html`, `.nojekyll`, `css/`, `js/`, `locales/`, and `assets/`. Keep the folder structure intact. The documentation and tests are optional for deployment.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. When deployment finishes, open the website URL shown in the Pages settings. A project site can be hosted at `https://OWNER.github.io/REPOSITORY/`. All site assets use relative paths, and navigation uses URL fragments.
5. For future changes, update the files and commit them to the publishing branch. GitHub Pages will rebuild the site.

Do not upload private materials, backups, or the original financial report to the public repository. Review permission to publish identifiable student photos and videos before going live. No repository or domain is created by this local release.

## Updating content

`js/state.js` contains public photos, timeline chapters, `studentTransitionCount` and `voiceVideos`. Add new activity entries to the appropriate year in `storyChapters`, with matching photo IDs and translations. Create new year chapters before Others. Our Story is the single timeline for all project activities; there is no separate Updates page. The higher-education tile uses a textual outcome until a verified count is supplied. To add an approved video, place the MP4 in a new `assets/videos` folder, then add a record to `voiceVideos` with `title`, `description`, `src`, optional `poster`, and optional WebVTT `captions`, `captionLanguage`, `captionLabel`. Videos use native browser controls, do not autoplay, and are not preloaded. Do not publish video files without appropriate consent.

`locales/` holds the English, French and Kiswahili translations. Have fluent speakers review new translations before publication.

## Tests

Install Playwright and Chromium separately if needed. Run `python tests/public_checks.py`. The public website does not require Python packages to run.
