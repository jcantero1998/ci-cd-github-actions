const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { renderHtml } = require('../scripts/build');

describe('renderHtml', () => {
  it('sustituye el marcador __BUILD_VERSION__ por la versión indicada', () => {
    const template = '<p>Versión: <code>__BUILD_VERSION__</code></p>';
    const result = renderHtml(template, '1.0.0');

    assert.equal(result, '<p>Versión: <code>1.0.0</code></p>');
    assert.ok(!result.includes('__BUILD_VERSION__'));
  });

  it('usa "dev" como versión por defecto si no se pasa ninguna', () => {
    const template = '<span>__BUILD_VERSION__</span>';
    const result = renderHtml(template);

    assert.equal(result, '<span>dev</span>');
  });

  it('lanza un error si la plantilla no contiene __BUILD_VERSION__', () => {
    const template = '<p>HTML sin marcador</p>';

    assert.throws(() => renderHtml(template, '1.0.0'), {
      message: /__BUILD_VERSION__/,
    });
  });
});