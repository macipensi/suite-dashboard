/* node shared/js/apps.test.js — controlla la chiave dei salvataggi e l'elenco delle suite. */
'use strict';
const assert = require('assert');
globalThis.window = globalThis;
require('./suite.js');
require('./apps.js');
const { suite, gruppi, apps } = globalThis.LogicaLab;

assert.strictEqual(suite.chiave, 'dashboard', 'la chiave è solo della dashboard e non cambia');

assert.ok(apps.length > 0, 'elenco vuoto');
['id', 'path', 'livello'].forEach(campo => {
  assert.strictEqual(new Set(apps.map(a => a[campo])).size, apps.length, 'valori ripetuti in ' + campo);
});
apps.forEach(a => {
  ['id', 'title', 'icon', 'description', 'path'].forEach(campo => assert.ok(a[campo], a.id + ': manca ' + campo));
  assert.ok(gruppi.some(g => g.id === a.gruppo), a.id + ': gruppo inesistente');
  assert.ok(['ready', 'soon'].includes(a.status), a.id + ': status non valido');
  assert.match(a.path, /^https:\/\/.+\/$/, a.id + ': path deve essere un indirizzo completo con la / finale');
});
console.log('ok: ' + apps.length + ' suite');
