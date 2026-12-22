// Checks the GDPR minimisation done by the "chiamata_conclusa" trigger.
// Run with: npm test  (uses Node's built-in test runner, no extra deps)
const test = require('node:test');
const assert = require('node:assert');
const trigger = require('../triggers/chiamata_conclusa.cjs');

const perform = trigger.operation.perform;

const payload = {
  call_id: 'call_1',
  paziente_nome: 'Gianluca',
  paziente_cognome: 'Rossi',
  paziente_telefono: '+393331234567',
  specialistica_richiesta: 'Dermatologia',
  data_proposta: '15 Giugno ore 14:30',
  trascrizione_clinica_completa: 'Il paziente ha un forte sfogo cutaneo...',
};

test('first name is reduced to an initial', () => {
  const [out] = perform({}, { cleanedRequest: payload });
  assert.strictEqual(out.paziente_visualizzazione, 'G. Rossi');
});

test('clinical transcript never leaves the trigger', () => {
  const [out] = perform({}, { cleanedRequest: payload });
  const serialised = JSON.stringify(out);
  assert.ok(!serialised.includes('sfogo cutaneo'));
  assert.ok(!serialised.includes('Gianluca'));
  assert.strictEqual(out.note_interne_criptate, 'DATI_OSCURATI_GDPR');
});

test('missing data gets safe defaults', () => {
  const [out] = perform({}, { cleanedRequest: {} });
  assert.strictEqual(out.paziente_visualizzazione, 'Paziente');
  assert.strictEqual(out.dipartimento, 'Medicina Generale');
  assert.strictEqual(out.data_appuntamento, 'Data da confermare');
});
