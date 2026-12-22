const handleVoiceWebhook = (z, bundle) => {
  const rawData = bundle.cleanedRequest || (bundle.request && bundle.request.body) || {};

  const cognome = rawData.paziente_cognome || 'Paziente';
  const nomeIniziale = rawData.paziente_nome ? `${rawData.paziente_nome[0]}.` : '';
  const pazienteProtetto = `${nomeIniziale} ${cognome}`.trim();

  return [
    {
      id: rawData.call_id || String(Date.now()),
      paziente_visualizzazione: pazienteProtetto,
      telefono: rawData.paziente_telefono,
      dipartimento: rawData.specialistica_richiesta || 'Medicina Generale',
      data_appuntamento: rawData.data_proposta || 'Data da confermare',
      note_interne_criptate: 'DATI_OSCURATI_GDPR',
    },
  ];
};

const performSubscribe = async (z, bundle) => {
  return {
    id: bundle.targetUrl,
    targetUrl: bundle.targetUrl,
  };
};

const performUnsubscribe = async (z, bundle) => {
  return {};
};

const performList = async (z, bundle) => {
  return [
    {
      id: 'call_123456',
      paziente_visualizzazione: 'G. Rossi',
      telefono: '+393331234567',
      dipartimento: 'Dermatologia',
      data_appuntamento: '15 Giugno ore 14:30',
      note_interne_criptate: 'DATI_OSCURATI_GDPR',
    },
  ];
};

module.exports = {
  key: 'chiamata_conclusa',
  noun: 'Chiamata',
  display: {
    label: 'Nuova Chiamata AI Conclusa',
    description: 'Triggers when the AI Voice call is completed for a patient.',
  },
  operation: {
    type: 'hook',
    performSubscribe,
    performUnsubscribe,
    perform: handleVoiceWebhook,
    performList,
    cleanInputData: false,
    inputFields: [
      { key: 'paziente_nome', required: false, type: 'string' },
      { key: 'paziente_cognome', required: false, type: 'string' },
      { key: 'paziente_telefono', required: false, type: 'string' },
      { key: 'specialistica_richiesta', required: false, type: 'string' },
      { key: 'data_proposta', required: false, type: 'string' },
      { key: 'call_id', required: false, type: 'string' },
    ],
    sample: {
      id: 'call_123456',
      paziente_visualizzazione: 'G. Rossi',
      telefono: '+393331234567',
      dipartimento: 'Dermatologia',
      data_appuntamento: '15 Giugno ore 14:30',
      note_interne_criptate: 'DATI_OSCURATI_GDPR',
    },
  },
};
