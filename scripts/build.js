const fs = require('node:fs');
const path = require('node:path');

const SRC_FILE = path.join(__dirname, '..', 'src', 'index.html');
const DIST_DIR = path.join(__dirname, '..', 'dist');
const DIST_FILE = path.join(DIST_DIR, 'index.html');

function renderHtml(template, version = 'dev') {
  if (!template.includes('__BUILD_VERSION__')) {
    throw new Error('La plantilla no contiene el marcador __BUILD_VERSION__');
  }
  return template.replaceAll('__BUILD_VERSION__', version);
}

function build() {
  const version = process.env.BUILD_VERSION || 'dev';
  const template = fs.readFileSync(SRC_FILE, 'utf8');
  const output = renderHtml(template, version);

  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.writeFileSync(DIST_FILE, output, 'utf8');

  console.log(`Build completado: ${DIST_FILE} (versión: ${version})`);
}

if (require.main === module) {
  build();
}

module.exports = { renderHtml, build };