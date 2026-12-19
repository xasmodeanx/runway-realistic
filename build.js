// Build a double-clickable, self-contained local game with no package install.
const fs = require('node:fs');
const read = path => fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trim();
const scripts = ['pets.js','game.js','art.js','stage.js','book.js','ui.js'].map(read).join('\n\n');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Runway Realistic</title><style>${read('style.css')}</style></head>
<body><div id="scene" aria-hidden="true"></div><main id="game"></main>
<div id="spoken" role="status"></div><div aria-hidden="true" id="notice"></div><div id="alert" role="alert"></div>
<dialog aria-labelledby="heading"></dialog>
<script>'use strict';
${scripts}
</script></body></html>\n`;
fs.writeFileSync('Runway Realistic.html',html);
