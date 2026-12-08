# IMPACT V1.13 — Public Website

A static, multilingual website for the IMPACT initiative.

## Run locally

Open Terminal in this folder and run `python3 -m http.server 8009 --bind 127.0.0.1`. Open `http://127.0.0.1:8009`.

## Public and private files

This directory contains only the public website, selected project photographs and public-facing content. There is no public archive or management route, no connection to IndexedDB and no automatic publication of private records. Keep the V1.9 archive workspace and all original documents separately on your computer. To access existing browser data, use the original browser and port or restore a backup in that local workspace. Do not deploy the V1.9 archive, original financial PDF, or any backup files.

Public photos can still be saved by visitors through browser tools even without a download button. Confirm appropriate publication permission before deployment.

## Publish with GitHub Pages

1. Create a new public GitHub repository for the initiative.
2. Upload the contents of this folder (not the enclosing folder or ZIP), including `index.html`, `.nojekyll`, `css/`, `js/`, `locales/`, and `assets/`. Keep the folder structure intact. The documentation and tests are optional for deployment.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. When deployment finishes, open the website URL shown in the Pages settings. A project site can be hosted at `https://OWNER.github.io/REPOSITORY/`. All site assets use relative paths, and navigation uses URL fragments.
5. For an existing site, upload the changed files to the same repository and commit directly to its publishing branch. GitHub Pages will rebuild the site. This release changes `js/state.js`, `js/pages.js`, `css/field-notes.css`, the three `locales/*.js` files, and `README.md` (plus test updates). Upload the new `assets/people/` and `assets/videos/` folders as well.

Do not upload private materials, backups, or the original financial report to the public repository. Review permission to publish identifiable student photos and videos before going live. No repository or domain is created by this local release.

## Updating content

`js/state.js` contains public photos, timeline chapters, `studentTransitionCount`, `schoolPeople` and `voiceVideos`. The staff list contains the principal and six teachers; six supplied portraits are included and Diana Malo has a text-only profile until a confirmed portrait is available. Two September 2023 videos are included with original audio, source-provided dates and extracted poster frames. No student alumni profiles are published. Add new activity entries to the appropriate year in `storyChapters`, with matching photo IDs and translations. Create new year chapters before Others. Our Story is the single timeline for all project activities; there is no separate Updates page. The homepage reports 65 school-reported further-education enrollments during 2023–2025 (7 university, 40 college, 18 village polytechnic). The 2026 figure is excluded because its destination breakdown is incomplete. The academic chart uses the school’s raw D+ or above counts; these are not cohort percentages or causal estimates. The September 2026 farming entry describes the school’s initiative and intended benefits, not an independently verified harvest or an IMPACT-funded activity. To add an approved video, place the MP4 in a new `assets/videos` folder, then add a record to `voiceVideos` with `title`, `description`, `src`, optional `poster`, and optional WebVTT `captions`, `captionLanguage`, `captionLabel`. Videos use native browser controls, do not autoplay, and are not preloaded. Do not publish video files without appropriate consent.

`locales/` holds the English, French and Kiswahili translations. Have fluent speakers review new translations before publication.

## Tests

Install Playwright and Chromium separately if needed. Run `python tests/public_checks.py`. The public website does not require Python packages to run.
