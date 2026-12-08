/**
 * What it does: Build the common page header.
 *
 * Inputs: label: Section label; title: Page heading; desc: Introductory text.
 *
 * Outputs: HTML string for the page header.
 */
const pageHead = (label, title, desc) => `<section class="pagehead"><div class="wrap"><div class="eyebrow">${label}</div><h1>${title}</h1><p>${desc}</p></div></section>`;
/**
 * What it does: Build the chronological story with expandable year chapters and inline photos.
 * Inputs: None; reads storyChapters.
 * Outputs: Timeline HTML with accessible disclosure controls.
 */
function timeline() {
    let html = '<div class="timeline story-timeline">';
    for (const [i, chapter] of storyChapters.entries()) {
        let entries = '';
        for (const [period, title, body] of chapter.items) {
            entries += `<div class="story-entry ${period ? '' : 'undated-entry'}">${period ? `<div class="story-period">${esc(period)}</div>` : ''}<div><h4>${esc(title)}</h4><p>${esc(body)}</p></div></div>`;
        }
        html += `<article class="event"><div class="date">${esc(chapter.year)}</div><details ${i === 0 ? 'open' : ''}><summary><h3>${esc(chapter.title)}</h3></summary><div class="story-entries">${entries}</div>${chapter.photos.length ? `<div class="story-photos">${chapter.photoHeading ? `<h4>${esc(chapter.photoHeading)}</h4>` : ''}${photoStrip(chapter.photos)}</div>` : ''}</details></article>`;
    }
    return html + '</div>';
}
/**
 * What it does: Build the historical project statistics section.
 *
 * Inputs: None.
 *
 * Outputs: HTML string containing project statistics.
 */
const stats = () => `<div class="stats"><div class="stat"><strong>2022</strong><span>Our initiative began</span></div><div class="stat"><strong>~50</strong><span>UBC student volunteers in the early years</span></div><div class="stat"><strong>6</strong><span>Teachers at the school</span></div><div class="stat"><strong>${studentTransitionCount}</strong><span>Students continuing their education, 2023–2025</span></div></div>`;
/**
 * What it does: Render a compact strip of featured project photographs.
 *
 * Inputs: ids: Ordered list of static media IDs to show.
 *
 * Outputs: HTML string containing a responsive image strip.
 */
function photoStrip(ids) {
    let html = '<div class="photo-strip">';
    for (const id of ids) {
        const item = staticMedia.find(
        /**
         * What it does: Find the built-in photograph matching the requested ID.
         * Inputs: x: Candidate photo record.
         * Outputs: Boolean indicating an ID match.
         */
        x => x.id === id);
        if (!item) continue;
        const label = translate(item.title);
        html += `<figure class="photo-tile"><button type="button" class="story-photo-button" data-view="${esc(item.id)}" aria-label="${esc(translate('Open') + ' ' + label)}"><img loading="lazy" src="${esc(photoPreview(item))}" alt="${esc(label)}"></button><figcaption>${esc(item.title)}</figcaption></figure>`;
    }
    return html + '</div>';
}
/**
 * What it does: Resolve the compressed preview path for a built-in photograph.
 * Inputs: item: Built-in media record.
 * Outputs: Relative JPEG preview path.
 */
function photoPreview(item) { return item.src.replace('photos/', 'previews/'); }
/**
 * What it does: Render a grid of recent project highlights based on the supplied PDF record.
 *
 * Inputs: None.
 *
 * Outputs: HTML string describing recent support areas and outcomes.
 */
function impactHighlights() {
    const highlights = [
        ['Learning materials', 'Textbooks, calculators, printed materials and classroom tools strengthened day-to-day learning.'],
        ['Science and digital learning', 'Laboratory support and digital teaching resources helped students engage with science and mathematics more practically.'],
        ['Teacher and student support', 'Local teachers, welfare support and exam-period assistance helped maintain continuity in the school community.'],
        ['Mentorship and pathways', 'Mentorship activities connected students with broader academic possibilities, including university and local college pathways.']
    ];
    return `<div class="cards impact-grid">${highlights.map(
    /**
     * What it does: Render one impact highlight card.
     *
     * Inputs: x: Highlight title and description; i: Highlight index.
     *
     * Outputs: HTML string for one highlight card.
     */
    (x, i) => `<article class="card"><div class="number">0${i + 1}</div><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div>`;
}
/**
 * What it does: Build the home page.

 *
 * Inputs: None; uses project content.
 *
 * Outputs: Home page HTML string.
 */
function home() { return `<section class="hero"><div class="wrap hero-grid"><div class="hero-title"><div class="eyebrow">Independent initiative · Since 2022</div><h1>Education opens<br>possibilities.</h1></div><div class="hero-context"><p>We are a volunteer initiative working alongside Vision of Albarta School in Kenya to help create more sustainable access to education.</p><div class="actions"><a class="button" href="#story">Discover our story <span aria-hidden="true">↗</span></a><a class="button secondary" href="#work">Explore our work</a></div></div></div></section><div class="wrap">${stats()}</div><section class="section"><div class="wrap split"><div><div class="eyebrow">Our beginning</div><h2>From sharing what we knew to listening to what was needed.</h2><a href="#story" class="button secondary">Read the full story</a></div><div><p>What began as a conversation in 2022 became a volunteer teaching initiative, bringing together students with different skills and backgrounds.</p><p>As we learned more about the school and the challenges of sustaining remote instruction, our approach changed. Rather than trying to be the school's teachers ourselves, we began working with local partners to help the school find the teachers and resources it needed.</p><p>IMPACT continues as a commitment to sustained, locally grounded collaboration.</p></div></div></section><section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Life at our partner school</div><h2>Our work in photographs.</h2><p>From classroom learning to school meals, these moments show what our partnership is about.</p></div><a href="#story" class="button secondary">Follow our journey</a></div>${photoStrip(['static-06','static-07','static-12','static-16'])}</div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What we do</div><h2>Small efforts. Lasting commitment.</h2></div><a href="#work" class="button secondary">Explore our work</a></div>${impactHighlights()}</div></section><section class="section dark"><div class="wrap split"><div><div class="eyebrow">A principle we carry forward</div><div class="quote">Opportunity should not depend entirely on where someone happens to be born.</div></div><div><p>Together with local educators, we continue to create opportunities for students to learn and pursue their goals.</p><a class="button" style="background:var(--lime);color:var(--green);border-color:var(--lime)" href="#story">Read our story</a></div></div></section>`; }
/**
 * What it does: Build the project story page.

 *
 * Inputs: None; uses project milestones.
 *
 * Outputs: Story page HTML string.
 */
function story() { return pageHead('01 / Our story', 'A journey since 2022', 'From our first conversations to the activities that continue today, explore how our partnership has grown.') + `<section class="section"><div class="wrap split"><div><div class="eyebrow">The timeline</div><h2>Learning as we went.</h2><p>Follow our journey, one chapter at a time.</p></div>${timeline()}</div></section>`; }
/**
 * What it does: Build a line chart of school-reported academic counts with a readable annual data table.
 * Inputs: None; reads academicOutcomes and the selected language.
 * Outputs: Accessible HTML and SVG for the academic progress card.
 */
function academicChart() {
    let guides = '', points = '', labels = '', rows = '', path = '';
    for (const n of [0, 3, 6, 9, 12]) {
        const y = 180 - n * 11;
        guides += `<line x1="32" x2="392" y1="${y}" y2="${y}" class="chart-guide"/><text x="24" y="${y+4}" text-anchor="end">${n}</text>`;
    }
    for (const [i, count] of academicOutcomes.entries()) {
        const x = 36 + i * 50, y = 180 - count * 11;
        path += `${i ? 'L' : 'M'}${x} ${y} `;
        points += `<circle cx="${x}" cy="${y}" r="4" class="chart-point"/><text x="${x}" y="${y-10}" text-anchor="middle" class="chart-value">${count}</text>`;
        labels += `<text x="${x}" y="201" text-anchor="middle">${2018+i}</text>`;
        rows += `<tr><th scope="row">${2018+i}</th><td>${count}</td></tr>`;
    }
    return `<article class="card outcome-card"><div class="eyebrow">School results, 2018–2025</div><h3>Academic progress</h3><p>Students achieving D+ or above</p><svg class="outcome-line" viewBox="0 0 410 215" role="img" aria-label="Students achieving D+ or above"><rect x="257" y="23" width="135" height="157" class="chart-era"/>${guides}<path d="${path}" class="chart-line"/>${points}${labels}</svg><p class="chart-summary">From 3 in 2022 to 12 in 2025</p><p class="small">IMPACT began in late 2022</p><details class="outcome-details"><summary>View annual figures</summary><table><thead><tr><th scope="col">Year</th><th scope="col">Students</th></tr></thead><tbody>${rows}</tbody></table></details></article>`;
}
/**
 * What it does: Build the destination breakdown and annual enrollment table.
 * Inputs: None; reads educationOutcomes.
 * Outputs: Accessible HTML for the enrollment chart and its underlying figures.
 */
function enrollmentChart() {
    let university = 0, college = 0, polytechnic = 0, rows = '';
    for (const row of educationOutcomes) {
        university += row.university; college += row.college; polytechnic += row.polytechnic;
        rows += `<tr><th scope="row">${row.year}</th><td>${row.university}</td><td>${row.college}</td><td>${row.polytechnic}</td><td>${row.university+row.college+row.polytechnic}</td></tr>`;
    }
    const total = university + college + polytechnic;
    return `<article class="card outcome-card"><div class="eyebrow">Enrollment destinations, 2023–2025</div><h3>Pathways to further education</h3><div class="destination-visual"><div class="outcome-donut" aria-hidden="true" style="--first:${university/total*100}%;--second:${(university+college)/total*100}%"><div><strong>${total}</strong><span>Students</span></div></div><div class="outcome-legend"><div><i class="legend-university"></i><span>University</span><strong>${university}</strong></div><div><i class="legend-college"></i><span>College</span><strong>${college}</strong></div><div><i class="legend-polytechnic"></i><span>Village polytechnic</span><strong>${polytechnic}</strong></div></div></div><p class="chart-summary">65 students continued to university, college or vocational education in 2023–2025.</p><details class="outcome-details"><summary>View annual figures</summary><table><thead><tr><th scope="col">Year</th><th scope="col">University</th><th scope="col">College</th><th scope="col">Village polytechnic</th><th scope="col">Total</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><th scope="row">Total</th><td>${university}</td><td>${college}</td><td>${polytechnic}</td><td>${total}</td></tr></tfoot></table></details></article>`;
}
/**
 * What it does: Compose the school outcomes section.
 * Inputs: None.
 * Outputs: HTML for both charts and the source attribution.
 */
function schoolOutcomes() {
    return `<section class="section outcome-section"><div class="wrap"><div class="eyebrow">Our impact</div><h2>Education in numbers</h2><p>We are proud to work alongside the school as its students pursue new opportunities.</p><div class="outcomes-grid">${academicChart()}${enrollmentChart()}</div><p class="outcome-source small">Source: Vision of Albarta School performance records.</p></div></section>`;
}
/**
 * What it does: Build the project work and outcomes page.
 *
 * Inputs: None; uses project content.
 *
 * Outputs: Work page HTML string.
 */
function work() {
    return pageHead('02 / Our work', 'Education, together.', 'Our work has evolved from remote teaching to supporting the school’s own capacity and resources.') + `<section class="section"><div class="wrap"><div class="split"><div><div class="eyebrow">School partnership</div><h2>Vision of Albarta School</h2></div><div><p>The school serves an underserved community in Kenya. Its principal, Ismael, identified the difficulty of finding qualified teachers, especially in mathematics and science, and the lack of support needed to sustain them.</p><p>IMPACT works with the school and local partners rather than operating the school itself.</p></div></div><div style="margin-top:30px">${impactHighlights()}</div></div></section><section class="section alt"><div class="wrap"><h2>Creating opportunities, together.</h2><p>We work with the school to support learning, student well-being and the resources that make education possible.</p>${photoStrip(['static-04','static-07','static-09','static-14'])}<div class="results-grid" style="margin-top:26px"><article class="card"><h3>School resources and equipment</h3><ul class="result-list"><li>Textbooks, calculators, cabinets and printing support strengthened classroom learning and school operations.</li><li>Laboratory chemicals and science resources supported more practical learning in core subjects.</li><li>Wi-Fi, water and other infrastructure improvements contributed to safer and more functional learning conditions.</li></ul></article><article class="card"><h3>Student support and opportunities</h3><ul class="result-list"><li>Sanitary pads and student welfare support helped students attend school with greater dignity and continuity.</li><li>Mentorship activities connected students with university students and broader education pathways.</li><li>Exam-period support, recognition initiatives and digital learning resources helped sustain motivation and academic progress.</li></ul></article></div></div></section>${schoolOutcomes()}`;
}
/**
 * What it does: Build the team introduction page.

 *
 * Inputs: None; uses project team content.
 *
 * Outputs: Team page HTML string.
 */
function team() {
    const volunteers = [['Jerry', 'Initiative lead', 'Helped start IMPACT and coordinate its development from remote teaching toward local support.'], ['Ryan', 'Core collaborator', 'Connected the team with the school and contributed local relationships through his family in Kenya.'], ['Charity', 'Core collaborator', 'Worked with the team to develop the initiative and rethink its long-term approach.'], ['Early volunteers', 'Teaching and coordination', 'Around 50 UBC students from different backgrounds contributed lessons, materials and coordination.']];
    let volunteerCards = '';
    for (const [name, role, bio] of volunteers) volunteerCards += `<article class="card"><h3>${esc(name)}</h3><div class="eyebrow">${esc(role)}</div><p>${esc(bio)}</p></article>`;
    let teacherCards = '';
    for (const person of schoolPeople) teacherCards += schoolPersonCard(person);
    return pageHead('03 / Our team', 'The people behind the work.', 'A collaboration between students, volunteers and local partners, built on different experiences and shared commitment.') + `<section class="section"><div class="wrap"><div class="section-head"><h2>Our volunteers</h2></div><div class="cards team-grid">${volunteerCards}</div></div></section><section class="section alt school-team"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Vision of Albarta School</div><h2>School leadership &amp; teachers</h2><p>Meet the educators shaping everyday learning in Korogocho, Kenya.</p></div></div><div class="school-people">${teacherCards}</div></div></section>`;
}
/**
 * What it does: Render a school staff profile with its supplied portrait, if available.
 * Inputs: person: Staff name, role, biography and optional portrait path.
 * Outputs: HTML for one staff profile.
 */
function schoolPersonCard(person) {
    const portrait = person.photo ? `<div class="staff-portrait"><img loading="lazy" src="${esc(person.photo)}" alt="${esc(person.name)}" width="220" height="260"></div>` : '';
    return `<article class="card staff-card${person.photo ? '' : ' text-only'}">${portrait}<div class="staff-copy"><h3 data-original>${esc(person.name)}</h3><div class="eyebrow">${esc(person.role)}</div><p>${esc(person.bio)}</p></div></article>`;
}

/**
 * What it does: Render approved videos or a concise introduction to Voices.
 * Inputs: None; reads voiceVideos from the public content configuration.
 * Outputs: Voices page HTML, including native video players when videos exist.
 */
function voices() {
    let cards = '';
    for (const video of voiceVideos) {
        cards += `<article class="card voice-card"><video controls controlslist="nodownload" playsinline preload="none" src="${esc(video.src)}" ${video.poster ? `poster="${esc(video.poster)}"` : ''}>${video.captions ? `<track kind="captions" src="${esc(video.captions)}" srclang="${esc(video.captionLanguage || 'en')}" label="${esc(video.captionLabel || 'English')}">` : ''}</video><div class="voice-copy"><div class="eyebrow">${esc(video.date || '')}</div><h3>${esc(video.title)}</h3><p>${esc(video.description || '')}</p></div></article>`;
    }
    return pageHead('Voices of IMPACT','Every voice matters.','Hear from the students, teachers and volunteers who shape our journey.') + `<section class="section"><div class="wrap">${cards ? `<div class="cards voices-grid">${cards}</div>` : '<div class="card voices-intro"><h2>Stories from our community</h2><p>Videos and personal reflections will be shared here soon.</p></div>'}</div></section>`;
}
/**
 * What it does: Display the initiative’s public email address.
 * Inputs: None; reads contactEmail.
 * Outputs: Minimal contact page HTML.
 */
function contact() {
    return `<section class="section contact-section"><div class="wrap"><article class="card contact-card contact-simple"><div class="eyebrow">General enquiries</div><h1>IMPACT email</h1><p><a class="contact-email" data-original href="mailto:${esc(contactEmail)}">${esc(contactEmail)}</a></p></article></div></section>`;
}
const routes = { home, story, work, team, voices, contact };
