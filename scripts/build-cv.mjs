/**
 * Builds public/Matthew-Oluwajuwon-CV.pdf from the same data as the site, so the two always match.
 *
 * Run with `npm run cv` after changing anything in src/data/. To fit two pages, the CV leaves out the site's AI toolkit
 * grid, the freelance products and the "Familiarity and experimentation" skills, and lists skills as text.
 * Needs Google Chrome (set CHROME_PATH if it isn't in the usual place) and CV_PHONE in .env: the phone number
 * appears only in the PDF, never on the site or in this repository.
 * Pass --keep-html to keep the generated HTML (it contains the phone number) for checking the layout.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pillars, steps, toolkitHighlight } from '../src/data/approach.ts';
import { earlierRoles, experience } from '../src/data/experience.ts';
import { about, site, stats } from '../src/data/site.ts';
import { certifications, education, skillTiers, skills } from '../src/data/skills.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const SITE_URL = 'https://matthewoluwajuwon.site';
const OUT = join(root, 'public', site.cv);
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

try {
  process.loadEnvFile(join(root, '.env'));
} catch {
  // No .env: CV_PHONE may still come from the environment.
}
const phone = process.env.CV_PHONE?.trim();
if (!phone) {
  console.error('Set CV_PHONE in .env (for example CV_PHONE="+234 ...") to build the CV.');
  process.exit(1);
}
if (!existsSync(CHROME)) {
  console.error(`Google Chrome not found at ${CHROME}. Set CHROME_PATH to its executable.`);
  process.exit(1);
}

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Same rule as emphasize() in src/lib/content.ts: **text** becomes bold, everything else is escaped. */
const em = (value) => esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
/** For text inside a CSS string, where HTML escaping doesn't apply. */
const css = (value) => String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/</g, '\\3c ');
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const roleTitle = (job) => `${esc(job.role)}${job.type ? ` (${esc(job.type)})` : ''}, ${esc(job.company)}`;

const jobHtml = (job) => {
  const meta = [job.meta, job.location].filter(Boolean).map(esc);
  if (job.caseStudy) meta.push(`<a href="${SITE_URL}/projects/${job.caseStudy}/">Case study</a>`);
  const bullets = (items) => `<ul class="bullets">${items.map((item) => `<li>${em(item)}</li>`).join('')}</ul>`;
  const body = job.groups
    ? job.groups
        .map(
          (group) =>
            `<p class="group"><strong>${esc(group.name)}</strong> <span>${esc(group.description)}</span></p>${bullets(group.highlights)}`,
        )
        .join('')
    : bullets(job.highlights ?? []);
  return `<article class="job">
    <div class="job-head"><h3>${roleTitle(job)}</h3><span class="period">${esc(job.period)}</span></div>
    <p class="job-meta">${meta.join(' <span aria-hidden="true">·</span> ')}</p>
    ${body}
  </article>`;
};

const pillarColours = ['green', 'indigo', 'amber'];

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<title>${esc(site.name)} - ${esc(site.role)} - CV</title>
<meta name="author" content="${esc(site.fullName)}" />
<style>
  @page { size: A4; margin: 10mm 0 8mm;
    @top-left { content: '${css(site.name)}  |  ${css(site.role)}'; padding-left: 14mm; font: 7.8pt 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #5b6070; }
    @top-right { content: '${css(site.email)}'; padding-right: 14mm; font: 7.8pt 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #5b6070; }
  }
  @page :first { margin: 0 0 8mm; @top-left { content: none; } @top-right { content: none; } }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { width: 210mm; font: 9pt/1.42 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1f2333; }
  a { color: inherit; text-decoration: none; }
  strong { font-weight: 700; color: #1f2333; }
  ul, ol { list-style: none; }

  .masthead { display: grid; grid-template-columns: 1fr auto; gap: 0 6mm; padding: 9mm 14mm 6mm; background: #151b3b; color: #fff; }
  .masthead h1 { font-size: 23pt; line-height: 1.1; letter-spacing: -0.01em; white-space: nowrap; }
  .masthead .title { margin-top: 1.2mm; font-size: 11pt; font-weight: 700; color: #a5b4fc; }
  .masthead .intro { margin-top: 2mm; max-width: 118mm; font-size: 9.6pt; line-height: 1.42; color: #e6e8f2; }
  .masthead .intro strong { color: #fff; }
  .pills { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 1.6mm; margin-top: 3mm; }
  .pill { padding: 0.6mm 2mm; font-size: 7.4pt; font-weight: 700; background: #2c3566; }
  .pill.green { background: #16a34a; }
  .contact { display: grid; grid-template-columns: auto auto; column-gap: 2.5mm; row-gap: 1.3mm; align-content: start; align-items: baseline; }
  .contact dt { text-align: right; font-size: 6.4pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8f96b8; }
  .contact dd { font-size: 8.2pt; color: #fff; }

  .page { padding: 5mm 14mm 0; }
  h2 { margin: 3.6mm 0 1.8mm; padding-bottom: 1mm; border-bottom: 0.75pt solid #dfe1e8; font-size: 8pt; letter-spacing: 0.07em; text-transform: uppercase; color: #4f46e5; }
  .cols-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
  .pillar { padding: 2mm 2.8mm 2.4mm; border: 0.75pt solid #dfe1e8; border-top-width: 2.5pt; }
  .pillar.green { border-top-color: #16a34a; }
  .pillar.indigo { border-top-color: #6366f1; }
  .pillar.amber { border-top-color: #f59e0b; }
  .pillar h3, .step h3 { font-size: 9pt; }
  .pillar p, .step p { margin-top: 0.7mm; font-size: 7.8pt; line-height: 1.34; color: #5b6070; }

  .stats { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.4mm; }
  .stat { padding: 1.8mm 2.6mm; background: #f2f3f7; }
  .stat .value { font-size: 13.5pt; font-weight: 700; line-height: 1.15; }
  .stat .prefix { font-size: 8pt; font-weight: 400; color: #5b6070; }
  .stat .label { margin-top: 0.4mm; font-size: 7.2pt; line-height: 1.3; color: #5b6070; }

  .profile p + p { margin-top: 1.1mm; }
  .profile p { font-size: 8.5pt; line-height: 1.38; color: #3d4252; }

  .step { padding: 2mm 2.8mm 2.3mm; border: 0.75pt solid #e4e6ec; background: #f8f9fb; }
  .step h3 { display: flex; align-items: center; gap: 1.6mm; }
  .step .n { display: inline-grid; place-items: center; width: 4mm; height: 4mm; font-size: 7.5pt; color: #fff; background: #4f46e5; }

  .highlight { margin-top: 2mm; padding: 1.8mm 2.8mm; border: 0.75pt solid #c9cdf7; background: #eef0fe; font-size: 8.1pt; line-height: 1.36; color: #3d4252; }

  .skills { display: grid; grid-template-columns: 30mm 1fr; gap: 1mm 2.5mm; align-items: baseline; }
  .skills dt { font-size: 6.6pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #5b6070; }
  .skills dd { font-size: 8pt; line-height: 1.36; color: #2a2f40; }
  .skills .sep { color: #a3a8b5; }

  h2, h3, .job-head, .job-meta, .group { break-after: avoid; }
  li, .highlight, .cols-2 > section { break-inside: avoid; }
  .job + .job { margin-top: 2.2mm; }
  .job-head { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; }
  .job h3 { font-size: 9.5pt; }
  .period { flex: none; font-size: 8.4pt; color: #5b6070; }
  .job-meta { font-size: 7.9pt; color: #6b7080; }
  .job-meta a { color: #4f46e5; text-decoration: underline; }
  .bullets { margin-top: 0.8mm; }
  .bullets li { position: relative; padding-left: 3.4mm; font-size: 8.2pt; line-height: 1.3; color: #3d4252; }
  .bullets li + li { margin-top: 0.2mm; }
  .bullets li::before { content: ''; position: absolute; left: 0.6mm; top: 1.55mm; width: 1.1mm; height: 1.1mm; border-radius: 50%; background: #6366f1; }
  .group { margin-top: 1mm; padding: 0.3mm 2mm; border-left: 2.5pt solid #4f46e5; background: #eef0fe; font-size: 8.4pt; }
  .group span { margin-left: 1.5mm; font-size: 7.8pt; color: #6b7080; }
  .earlier { margin-top: 2.2mm; }
  .earlier h3 { font-size: 9.2pt; }
  .earlier li { margin-top: 0.4mm; font-size: 8.1pt; line-height: 1.3; color: #3d4252; }
  .cols-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; }
  .cols-2 h2 { margin-top: 3mm; }
  .cols-2 p { font-size: 8.1pt; color: #3d4252; }
</style>
</head>
<body>
<header class="masthead">
  <div>
    <h1>${esc(site.fullName)}</h1>
    <p class="title">${esc(site.role)}</p>
    <p class="intro">${em(site.headline)}</p>
  </div>
  <dl class="contact">
    <dt>Email</dt><dd><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></dd>
    <dt>Phone</dt><dd>${esc(phone)}</dd>
    <dt>Website</dt><dd><a href="${SITE_URL}/">${bare(SITE_URL)}</a></dd>
    <dt>LinkedIn</dt><dd><a href="${esc(site.socials.linkedin)}">${esc(site.socials.linkedin.split('/in/')[1])}</a></dd>
    <dt>GitHub</dt><dd><a href="${esc(site.socials.github)}">${esc(bare(site.socials.github))}</a></dd>
  </dl>
  <ul class="pills">
    <li class="pill green">${esc(site.availability)}</li>
    <li class="pill">${esc(site.location)}</li>
    <li class="pill">Open to ${esc(site.engagement.toLowerCase())}</li>
  </ul>
</header>

<main class="page">
  <ul class="cols-3">
    ${pillars.map((p, i) => `<li class="pillar ${pillarColours[i % 3]}"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></li>`).join('')}
  </ul>

  <h2>In numbers</h2>
  <ul class="stats">
    ${stats
      .map(
        (s) =>
          `<li class="stat"><p class="value">${s.prefix ? `<span class="prefix">${esc(s.prefix)} </span>` : ''}${esc(s.value)}</p><p class="label">${esc(s.label)}</p></li>`,
      )
      .join('')}
  </ul>

  <h2>Profile</h2>
  <div class="profile">${about.map((p) => `<p>${em(p)}</p>`).join('')}</div>

  <h2>How I work</h2>
  <ol class="cols-3">
    ${steps.map((s, i) => `<li class="step"><h3><span class="n">${i + 1}</span>${esc(s.title)}</h3><p>${esc(s.body)}</p></li>`).join('')}
  </ol>

  <p class="highlight">${em(toolkitHighlight)}</p>

  <h2>Full-stack, AI and cloud skills</h2>
  <dl class="skills">
    ${[...skillTiers.filter((tier) => tier.name !== 'Familiarity and experimentation'), ...skills]
      .map((g) => `<dt>${esc(g.name)}</dt><dd>${g.items.map(esc).join('<span class="sep"> · </span>')}</dd>`)
      .join('')}
  </dl>

  <section>
    <h2>Experience</h2>
    ${experience.map(jobHtml).join('')}
    <div class="earlier">
      <h3>Earlier and shorter roles</h3>
      <ul>
        ${earlierRoles
          .map(
            (r) =>
              `<li><strong>${esc(r.company)}</strong>, ${esc(r.role)}${r.type ? `, ${esc(r.type.toLowerCase())}` : ''} (${esc(r.period)}): ${em(r.summary)}</li>`,
          )
          .join('')}
      </ul>
    </div>

    <div class="cols-2">
      <section>
        <h2>Education</h2>
        <p><strong>${esc(education.school)}</strong></p>
        ${education.awards.map((a) => `<p>${esc(a.title)} | ${esc(a.detail)}</p>`).join('')}
      </section>
      <section>
        <h2>Certifications</h2>
        ${certifications.map((c) => `<p>${esc(c.title)} (${esc(c.detail)})</p>`).join('')}
      </section>
    </div>
  </section>
</main>
</body>
</html>`;

const work = mkdtempSync(join(tmpdir(), 'cv-'));
const htmlPath = join(work, 'cv.html');
const pdfPath = join(work, 'cv.pdf');
writeFileSync(htmlPath, html);
let pdf;
try {
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${join(work, 'profile')}`,
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'ignore', timeout: 60_000 },
  );
  pdf = readFileSync(pdfPath);
} finally {
  if (process.argv.includes('--keep-html')) console.log(`HTML kept at ${htmlPath} (contains the phone number).`);
  else rmSync(work, { recursive: true, force: true });
}

// Chrome stamps every PDF with the time it was made. Keep the existing file when nothing else differs,
// so running this again without changes leaves git clean.
const withoutDates = (bytes) => bytes.toString('latin1').replace(/\/(CreationDate|ModDate) \(D:[^)]*\)/g, '');
const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
const summary = `${pages} page${pages === 1 ? '' : 's'}`;
if (existsSync(OUT) && withoutDates(readFileSync(OUT)) === withoutDates(pdf)) {
  console.log(`CV unchanged (${summary}): kept ${OUT}.`);
} else {
  writeFileSync(OUT, pdf);
  console.log(`Wrote ${OUT}: ${summary}.`);
}
if (pages > 2) console.warn('The CV runs past two pages: shorten the content or tighten the layout.');
