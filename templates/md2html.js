// Tiny markdown-to-HTML converter, build-time only, no external libs.
// Handles: #/##/### headers, paragraphs, ordered lists, unordered lists,
// bold (**x**), inline code (`x`), horizontal rules (---), and blank-line
// paragraph breaks. Good enough for the template READMEs in this vault.
const fs = require('fs');
const path = require('path');

function inline(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let i = 0;
  let inOl = false;
  let inUl = false;

  function closeLists() {
    if (inOl) { html += '</ol>\n'; inOl = false; }
    if (inUl) { html += '</ul>\n'; inUl = false; }
  }

  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) { closeLists(); i++; continue; }
    if (/^---+\s*$/.test(line)) { closeLists(); html += '<hr>\n'; i++; continue; }

    let m;
    if ((m = line.match(/^###\s+(.*)$/))) { closeLists(); html += `<h4>${inline(m[1])}</h4>\n`; i++; continue; }
    if ((m = line.match(/^##\s+(.*)$/))) { closeLists(); html += `<h3>${inline(m[1])}</h3>\n`; i++; continue; }
    if ((m = line.match(/^#\s+(.*)$/))) { closeLists(); html += `<h2>${inline(m[1])}</h2>\n`; i++; continue; }

    if ((m = line.match(/^\d+\.\s+(.*)$/)) || (m = line.match(/^[-*]\s+(.*)$/))) {
      const ordered = /^\d+\.\s+/.test(line);
      if (ordered && !inOl) { closeLists(); html += '<ol>\n'; inOl = true; }
      if (!ordered && !inUl) { closeLists(); html += '<ul>\n'; inUl = true; }
      let buf = [m[1]];
      i++;
      // continuation lines: indented, non-blank, not a new list marker/heading
      while (
        i < lines.length &&
        /^\s+\S/.test(lines[i]) &&
        !/^\s*(\d+\.|[-*])\s+/.test(lines[i])
      ) {
        buf.push(lines[i].trim());
        i++;
      }
      html += `<li>${inline(buf.join(' '))}</li>\n`;
      continue;
    }

    // paragraph: collect until blank line or a line starting a new block
    closeLists();
    let buf = [line];
    i++;
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^---+\s*$/.test(lines[i]) &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^[-*]\s+/.test(lines[i])
    ) {
      buf.push(lines[i]);
      i++;
    }
    html += `<p>${inline(buf.join(' '))}</p>\n`;
  }
  closeLists();
  return html;
}

const targets = ['n8n-call-to-crm', 'n8n-form-to-crm', 'ghl-missed-call-textback'];
const out = {};
for (const t of targets) {
  const mdPath = path.join(__dirname, t, 'README.md');
  const md = fs.readFileSync(mdPath, 'utf8');
  out[t] = mdToHtml(md);
}
fs.writeFileSync(path.join(__dirname, '_readme-html.json'), JSON.stringify(out, null, 2));
console.log('Wrote _readme-html.json for:', targets.join(', '));
