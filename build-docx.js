// Build Nexus-Versions.docx from VERSIONS.md content
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, LevelFormat, ExternalHyperlink,
  BorderStyle, WidthType, ShadingType, TabStopType, TabStopPosition,
  Header, Footer, PageNumber, PageBreak,
} = require('docx');

// === Helpers =================================================================
const ink = '0A0A0F';
const ink2 = '3D3D4A';
const ink3 = '73738A';
const line = 'E6E8EE';
const orange = 'EA580C';
const orangeSoft = 'FFF1E6';
const teal = '0F766E';
const slate = '475569';
const paper2 = 'F1F2F6';

const border = (color = line) => ({ style: BorderStyle.SINGLE, size: 4, color });
const cellBorders = { top: border(), bottom: border(), left: border(), right: border() };

const para = (text, opts = {}) =>
  new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, ...opts })],
  });

const h1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  spacing: { before: 280, after: 160 },
  children: [new TextRun({ text, bold: true, size: 40, color: ink })],
});

const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 240, after: 120 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: orange, space: 4 } },
  children: [new TextRun({ text, bold: true, size: 30, color: ink })],
});

const h3 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text, bold: true, size: 24, color: ink2 })],
});

const body = (text, opts = {}) => new Paragraph({
  spacing: { before: 60, after: 60, line: 320 },
  children: [new TextRun({ text, size: 22, color: ink2, ...opts })],
});

// rich body: array of {text, opts}
const rich = (parts, paraOpts = {}) => new Paragraph({
  spacing: { before: 60, after: 60, line: 320 },
  ...paraOpts,
  children: parts.map(p => p instanceof ExternalHyperlink ? p : new TextRun({ size: 22, color: ink2, ...p })),
});

const bullet = (parts) => new Paragraph({
  numbering: { reference: 'bullets', level: 0 },
  spacing: { before: 30, after: 30, line: 320 },
  children: (Array.isArray(parts) ? parts : [{ text: parts }]).map(p =>
    p instanceof ExternalHyperlink ? p : new TextRun({ size: 22, color: ink2, ...p })
  ),
});

const numbered = (text) => new Paragraph({
  numbering: { reference: 'numbers', level: 0 },
  spacing: { before: 30, after: 30, line: 320 },
  children: [new TextRun({ text, size: 22, color: ink2 })],
});

const placeholder = (text) => new TextRun({ text, italics: true, color: ink3, size: 22 });

const code = (text) => new Paragraph({
  spacing: { before: 80, after: 80 },
  shading: { type: ShadingType.CLEAR, fill: paper2, color: 'auto' },
  border: { top: border(line), bottom: border(line), left: border(line), right: border(line) },
  children: text.split('\n').map((ln, i) => new TextRun({
    text: ln,
    font: 'Consolas',
    size: 20,
    color: ink,
    break: i === 0 ? 0 : 1,
  })),
});

const blockquote = (lines) => {
  return lines.map((parts, i) => new Paragraph({
    spacing: { before: i === 0 ? 80 : 20, after: i === lines.length - 1 ? 80 : 20 },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: orange, space: 8 } },
    indent: { left: 200 },
    children: parts.map(p => new TextRun({ size: 22, color: ink2, ...p })),
  }));
};

// Table helpers
const tCell = (content, opts = {}) => new TableCell({
  borders: cellBorders,
  width: { size: opts.width || 2000, type: WidthType.DXA },
  shading: opts.shading ? { type: ShadingType.CLEAR, fill: opts.shading, color: 'auto' } : undefined,
  margins: { top: 80, bottom: 80, left: 120, right: 120 },
  children: (Array.isArray(content) ? content : [content]).map(c =>
    typeof c === 'string'
      ? new Paragraph({ children: [new TextRun({ text: c, size: 20, color: ink2, ...(opts.runOpts || {}) })] })
      : c
  ),
});

const tHeader = (cells, widths) =>
  new TableRow({
    tableHeader: true,
    children: cells.map((c, i) => tCell(c, { width: widths[i], shading: orangeSoft, runOpts: { bold: true, color: ink } })),
  });

const tRow = (cells, widths) =>
  new TableRow({ children: cells.map((c, i) => tCell(c, { width: widths[i] })) });

const buildTable = (headers, rows, widths) => {
  const totalWidth = widths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: widths,
    rows: [tHeader(headers, widths), ...rows.map(r => tRow(r, widths))],
  });
};

const spacer = () => new Paragraph({ spacing: { before: 100, after: 100 }, children: [] });

const link = (text, url) => new ExternalHyperlink({
  link: url,
  children: [new TextRun({ text, color: '2E75B6', underline: {}, size: 22 })],
});

// === Content =================================================================
const content = [];

// Title
content.push(new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 0, after: 80 },
  children: [new TextRun({ text: 'Nexus — Design Versions', bold: true, size: 56, color: ink })],
}));

content.push(body('A static prototype of the Nexus AI outbound platform UI, built across multiple design iterations. Each version is a self-contained branch on GitHub with the same 8 pages but a different design language.'));

content.push(...blockquote([
  [{ text: 'Repo: ', bold: true }, { text: 'https://github.com/Raviejaneuzen/nexus-ai' }],
  [{ text: 'Author: ', bold: true }, { text: 'Jaswanth S.' }],
  [{ text: 'Last updated: ', bold: true }, placeholder('<add date>')],
]));

// ===== Pages covered =========================================================
content.push(h2('Pages covered (all versions)'));

content.push(buildTable(
  ['Page', 'File', 'Purpose'],
  [
    ['Dashboard',    'dashboard.html', 'KPIs, intent signals chart, plan usage, top roles & products'],
    ['Lead Journey', 'gtm.html',       'Lead pipeline · conversation thread · outreach flow'],
    ['New Run',      'new-run.html',   'Onboarding flow to index a new product/service URL'],
    ['Bookings',     'bookings.html',  'Demo calendar + agenda + booking insights'],
    ['Automations',  'automation.html','Schedule of automated lead-gen sequences'],
    ['Inbox',        'inbox.html',     'Inbound replies triaged by AI intent'],
    ['Reports',      'reports.html',   'Daily/weekly digest configuration + history'],
    ['Analytics',    'analytics.html', 'Campaign performance · funnel · per-step breakdown'],
  ],
  [1800, 1800, 5760]
));

// ===== Version 1 =============================================================
content.push(h2('Version 1 — Editorial Bento'));

content.push(...blockquote([
  [{ text: 'Branch: ', bold: true }, { text: 'version1', font: 'Consolas' }, { text: '   ·   ' }, { text: 'Commit: ', bold: true }, { text: 'cfff53b', font: 'Consolas' }, { text: '   ·   ' }, { text: 'PR / preview: ', bold: true }, placeholder('<add link>')],
]));

content.push(h3('Design philosophy'));
content.push(body('A warm editorial publication aesthetic — like reading a magazine spread, not a SaaS dashboard. Big serif headlines, generous whitespace, lettered section markers, italic pull-quote subtitles.'));

content.push(h3('Key characteristics'));
content.push(bullet([{ text: 'Background: ', bold: true }, { text: 'Cream #fbf8f3 with subtle dotted texture overlay' }]));
content.push(bullet([{ text: 'Typography: ', bold: true }, { text: 'Fraunces (serif) for page titles, stat numbers, card labels · Inter for body, UI' }]));
content.push(bullet([{ text: 'Navigation: ', bold: true }, { text: 'Left icon rail sidebar (82px) with hover-expand to 220px' }]));
content.push(bullet([{ text: 'Cards: ', bold: true }, { text: 'Soft-shadow rounded cards in a bento grid (asymmetric, multi-size)' }]));
content.push(bullet([{ text: 'Accent palette: ', bold: true }, { text: 'Orange brand + warm secondary (plum, mustard, sky, berry) for avatars' }]));
content.push(bullet([{ text: 'Section markers: ', bold: true }, { text: 'Lettered chips (A, B, C…) in front of each card label' }]));

content.push(h3('What makes it distinctive'));
content.push(bullet('Lots of italic accent words inside page titles'));
content.push(bullet('Numbered/lettered "editorial flourish" markers on every card'));
content.push(bullet('Subtle paper-grain feel'));
content.push(bullet('Generous 24px+ padding on cards'));

content.push(h3('Reference / inspirations'));
content.push(bullet(placeholder('<add link to inspiration site>')));
content.push(bullet(placeholder('<add link to mood board>')));
content.push(bullet(placeholder('<add Figma file>')));

content.push(h3('Deploy'));
content.push(rich([{ text: 'Render: ', bold: true }, placeholder('<add live URL>')]));

content.push(h3('Screenshots'));
content.push(bullet(placeholder('<add screenshot links>')));

// ===== Version 2 =============================================================
content.push(h2('Version 2 — Refined SaaS × Editorial Hybrid'));

content.push(...blockquote([
  [{ text: 'Branch: ', bold: true }, { text: 'version2', font: 'Consolas' }, { text: '   ·   ' }, { text: 'Commit: ', bold: true }, { text: '5c2a926', font: 'Consolas' }, { text: '   ·   ' }, { text: 'PR / preview: ', bold: true }, placeholder('<add link>')],
]));

content.push(h3('Design philosophy'));
content.push(body('A Stripe/Notion-grade clean SaaS base with a touch of editorial warmth retained from v1. Pure white, generous, professional — but page titles and stat numbers still use Fraunces serif for character.'));

content.push(h3('Key characteristics'));
content.push(bullet([{ text: 'Background: ', bold: true }, { text: 'Pure white #ffffff' }]));
content.push(bullet([{ text: 'Typography: ', bold: true }, { text: 'Fraunces for page titles/stat numbers · Inter for body · JetBrains Mono for labels' }]));
content.push(bullet([{ text: 'Navigation: ', bold: true }, { text: 'Left icon rail sidebar (64px) with hover-expand to 220px — push layout, no overlap' }]));
content.push(bullet([{ text: 'Cards: ', bold: true }, { text: 'White with 1px #ececef border + 12px radius + subtle inset highlight' }]));
content.push(bullet([{ text: 'Buttons: ', bold: true }, { text: 'Black btn-primary, orange btn-orange, ghost variant' }]));
content.push(bullet([{ text: 'Tabs: ', bold: true }, { text: 'Segmented control inside a paper-2 background tray' }]));
content.push(bullet([{ text: 'KPI hover: ', bold: true }, { text: 'Orange-tinted glow shadow + 1px lift' }]));
content.push(bullet([{ text: 'Color discipline: ', bold: true }, { text: 'Pure white bg, orange brand only, cool neutral grayscale text' }]));

content.push(h3('What makes it distinctive'));
content.push(bullet('Best balance of "professional" + "approachable"'));
content.push(bullet('Editorial italic emphasis still present but restrained'));
content.push(bullet('Hover-expand sidebar is the signature interaction'));

content.push(h3('Reference / inspirations'));
content.push(bullet(placeholder('<add link to Stripe Atlas / Notion reference>')));
content.push(bullet(placeholder('<add link to inspiration site>')));

content.push(h3('Deploy'));
content.push(rich([{ text: 'Render: ', bold: true }, placeholder('<add live URL>')]));

content.push(h3('Screenshots'));
content.push(bullet(placeholder('<add screenshot links>')));

// ===== Version 3 =============================================================
content.push(h2('Version 3 — Top Nav · Custom Per-Page Layouts'));

content.push(...blockquote([
  [{ text: 'Branch: ', bold: true }, { text: 'version3', font: 'Consolas' }, { text: '   ·   ' }, { text: 'Commit: ', bold: true }, { text: 'e94e864', font: 'Consolas' }, { text: '   ·   ' }, { text: 'PR / preview: ', bold: true }, placeholder('<add link>')],
]));

content.push(h3('Design philosophy'));
content.push(body('Maximum information density and per-page domain-specific layouts. Top navigation frees up horizontal space below. Every major page got a fundamentally different structural template instead of a generic card grid.'));

content.push(h3('Key characteristics'));
content.push(bullet([{ text: 'Background: ', bold: true }, { text: 'Pure white with subtle top gradient haze (orange + slate radial blobs)' }]));
content.push(bullet([{ text: 'Typography: ', bold: true }, { text: 'Plus Jakarta Sans (UI, titles, stats) · JetBrains Mono (labels, data) · no serif anywhere' }]));
content.push(bullet([{ text: 'Navigation: ', bold: true }, { text: 'Top horizontal bar (60px) with frosted blur — logo + + New run CTA + 7 nav items inline + notifications + avatar' }]));
content.push(bullet([{ text: 'Active nav: ', bold: true }, { text: 'Subtle orange-soft pill background' }]));

content.push(h3('Per-page custom layouts (the v3 signature)'));

content.push(buildTable(
  ['Page', 'Custom pattern'],
  [
    ['Dashboard',     'Activity-feed timeline · radial meter dials · sparkline product cards · tag-cloud roles · funnel + AI insight + quick-action tiles'],
    ['Lead Journey',  'Kanban board with 5 stage columns + lead cards (gradient avatars, score temperature 92°, channel chips). Click any card → slide-in drawer with sequential reveal. List tab = prospect-search w/ filter sidebar + data table'],
    ['New Run',       'Animated orange orb hero + 3-step indicator + product/service choice cards + URL input with gradient CTA + recent runs + floating chat bubble'],
    ['Bookings',      'Dark gradient "Up next" hero with live countdown + week strip + hourly agenda timeline w/ "now" line + right rail insights stack'],
    ['Automations',   'Tabbed: Schedule table (default) + Sequence builder (step blocks · message editor · email envelope · rich-text toolbar)'],
    ['Inbox',         'Triage hero w/ intent distribution bar + main conversation pane with key-info extraction chips + AI suggestion carousel (3 reply options) + right rail message queue'],
    ['Reports',       'Email-style subscription cards (Daily / Weekly / Custom) + countdown banner + snapshot KPI tiles + dual-line chart + date-grouped delivery timeline'],
    ['Analytics',     'KPI strip w/ inline sparklines + per-product leaderboard w/ rank badges + horizontal bars + treemap intent breakdown + per-step bars'],
  ],
  [2000, 7360]
));

content.push(h3('What makes it distinctive'));
content.push(bullet('No two pages look structurally similar — each page has a layout that matches its data model'));
content.push(bullet('Live "now" indicators, sequential reveal animations, pulse dots'));
content.push(bullet('Tab toggles wired up (Calendar/List, Board/List/Timeline, Schedule/Builder, intent filters)'));

content.push(h3('Reference / inspirations'));
content.push(bullet('Linear · Vercel · Attio · Cron · HubSpot'));
content.push(bullet(placeholder('<add link to reference 1>')));
content.push(bullet(placeholder('<add link to reference 2>')));

content.push(h3('Deploy'));
content.push(rich([{ text: 'Render: ', bold: true }, placeholder('<add live URL>')]));

content.push(h3('Screenshots'));
content.push(bullet(placeholder('<add screenshot links>')));

// ===== Comparison ============================================================
content.push(h2('Side-by-side comparison'));

content.push(buildTable(
  ['Aspect', 'v1 Editorial', 'v2 Hybrid', 'v3 Top Nav'],
  [
    ['Background',       'Cream + dots',        'Pure white',                 'White + faint gradient'],
    ['Title font',       'Fraunces serif',      'Fraunces serif',             'Plus Jakarta Sans'],
    ['Body font',        'Inter',               'Inter',                       'Plus Jakarta Sans'],
    ['Numbers',          'Fraunces',            'Fraunces',                    'Plus Jakarta + tabular'],
    ['Mono font',        '—',                   'JetBrains Mono',              'JetBrains Mono'],
    ['Navigation',       'Icon rail, hover-expand', 'Icon rail, hover-expand', 'Horizontal top bar'],
    ['Card style',       'Soft shadow + 16px radius', 'Hairline + 12px radius', 'Hairline + 14px radius, hover lifts'],
    ['Buttons',          'Black pills',         'Black + orange filled',       'Orange filled, gradient on CTAs'],
    ['Tabs',             'Segmented pills',     'Segmented pills',             'Segmented pills'],
    ['Accents',          'Plum / mustard / sky', 'Orange only',                 'Multi-color → toned to orange'],
    ['Per-page layout',  'Same bento everywhere', 'Same bento everywhere',     'Custom per page'],
    ['Signature feel',   'Editorial magazine',  'Stripe-grade SaaS',           'Dense per-domain app'],
  ],
  [2360, 2360, 2360, 2280]
));

// ===== Tech stack ============================================================
content.push(h2('Tech stack (all versions)'));
content.push(bullet('Static HTML + CSS + vanilla JS — no build step'));
content.push(bullet('Google Fonts (Fraunces / Inter / Plus Jakarta Sans / JetBrains Mono)'));
content.push(bullet('Each page is a single .html file sharing styles.css and _shell.js'));
content.push(bullet('Sidebar/top-nav rendered by _shell.js injecting into <div id="shell">'));
content.push(bullet('Deployed as a Static Site on Render — Publish Directory ".", no build command'));

content.push(h3('File structure'));
content.push(code(`nexus-ai/
├── index.html         # redirect to dashboard
├── styles.css         # shared design tokens + components
├── _shell.js          # renders sidebar / top nav
├── dashboard.html
├── gtm.html
├── new-run.html
├── bookings.html
├── automation.html
├── inbox.html
├── reports.html
└── analytics.html`));

// ===== Switching =============================================================
content.push(h2('How to switch versions locally'));
content.push(code(`git checkout version1   # editorial bento
git checkout version2   # refined hybrid
git checkout version3   # top nav + custom layouts`));

// ===== Deploy ================================================================
content.push(h2('How to deploy a specific version on Render'));
content.push(numbered('Render dashboard → New + → Static Site'));
content.push(numbered('Connect repo: Raviejaneuzen/nexus-ai'));
content.push(numbered('Branch: version1 | version2 | version3'));
content.push(numbered('Build command: (empty)'));
content.push(numbered('Publish directory: "."'));

// ===== References ============================================================
content.push(h2('References & inspiration (shared across versions)'));
content.push(body('Add the links you want to include — design references, Figma files, articles, screenshots.', { italics: true, color: ink3 }));
content.push(bullet(placeholder('<reference 1>')));
content.push(bullet(placeholder('<reference 2>')));
content.push(bullet(placeholder('<reference 3>')));
content.push(bullet(placeholder('<reference 4>')));
content.push(bullet(placeholder('<reference 5>')));

// ===== Changelog =============================================================
content.push(h2('Changelog'));
content.push(buildTable(
  ['Date', 'Version', 'Note'],
  [
    [new Paragraph({ children: [placeholder('<date>')] }), 'v1', 'Initial editorial bento'],
    [new Paragraph({ children: [placeholder('<date>')] }), 'v2', 'Refined Stripe/Notion hybrid'],
    [new Paragraph({ children: [placeholder('<date>')] }), 'v3', 'Top nav + 8 custom page layouts'],
  ],
  [2400, 1600, 5360]
));

// ===== Credits ===============================================================
content.push(h2('Credits'));
content.push(rich([
  { text: 'Built by ' },
  { text: 'Jaswanth S.', bold: true },
  { text: ' with ' },
  link('Claude Code', 'https://claude.com/claude-code'),
  { text: '.' },
]));

// === Document ================================================================
const doc = new Document({
  creator: 'Jaswanth S.',
  title: 'Nexus — Design Versions',
  description: 'Documentation for three design iterations of the Nexus outbound platform',
  styles: {
    default: { document: { run: { font: 'Calibri', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 40, bold: true, font: 'Calibri', color: ink },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 30, bold: true, font: 'Calibri', color: ink },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'Calibri', color: ink2 },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [
      { reference: 'bullets',
        levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
      { reference: 'numbers',
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 }, // US Letter
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: 'Nexus — Design Versions', size: 18, color: ink3, italics: true })],
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: line, space: 4 } },
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: 'Page ', size: 18, color: ink3 }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, color: ink3 }),
            new TextRun({ text: ' · github.com/Raviejaneuzen/nexus-ai', size: 18, color: ink3 }),
          ],
        })],
      }),
    },
    children: content,
  }],
});

const outPath = path.join(__dirname, 'Nexus-Versions.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(outPath, buf);
  console.log('Wrote', outPath, '(' + buf.length + ' bytes)');
}).catch(e => { console.error(e); process.exit(1); });
