import fs from 'node:fs';

const items = [
  ['319835','quill'], ['7462','books'], ['104197','calendar'],
  ['261134','clock'], ['239139','abacus'], ['320423','telephone'],
  ['262372','hourglass'], ['7555','book'], ['1187','envelope'],
  ['232625','house'], ['275892','ring'], ['3026','letter']
];

const inkFilter = '<defs><filter id="site-gold-ink" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">' +
  '<feColorMatrix type="matrix" values="0 0 0 0 0.882  0 0 0 0 0.741  0 0 0 0 0.475  -0.2126 -0.7152 -0.0722 0 1" result="ink"/>' +
  '<feComposite in="ink" in2="SourceAlpha" operator="in"/></filter></defs>';

for (const [id, name] of items) {
  let svg = fs.readFileSync('assets/illustrations/web-originals/oc-' + id + '.svg', 'utf8');
  const root = /<svg\b[^>]*>/;
  const end = /<\/svg\s*>/;
  if (!root.test(svg) || !end.test(svg)) throw Error('Invalid SVG ' + id);
  // Preserve the source shading as varying gold opacity. White becomes transparent.
  svg = svg.replace(root, tag => tag + inkFilter + '<g filter="url(#site-gold-ink)">')
    .replace(end, '</g></svg>');
  fs.writeFileSync('public/illustrations/web-' + name + '.svg', svg);
}
