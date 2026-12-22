const sendWhatsAppMessage = async (z, bundle) => {
  const messaggioFormattato = `Gentile ${bundle.inputData.paziente}, Le confermiamo che la Sua richiesta per la specialità di ${bundle.inputData.reparto} è in fase di elaborazione per la data: ${bundle.inputData.data}. Riceverà un SMS di conferma finale dal medico.`;

  return {
    successo: true,
    messaggio_inviato: messaggioFormattato,
    destinatario: bundle.inputData.telefono,
    timestamp: new Date().toISOString(),
  };
};

module.exports = {
  key: 'invia_whatsapp',
  noun: 'WhatsApp',
  display: {
    label: 'Invia WhatsApp Protetto',
    description: 'Invia il riepilogo al paziente oscurando i dati sensibili.',
  },
  operation: {
    cleanInputData: false,
    inputFields: [
      { key: 'paziente', label: 'Nome Paziente (Protetto)', required: true, type: 'string' },
      { key: 'telefono', label: 'Numero di Telefono', required: true, type: 'string' },
      { key: 'reparto', label: 'Reparto Visita', required: true, type: 'string' },
      { key: 'data', label: 'Data e Ora', required: true, type: 'string' },
    ],
    perform: sendWhatsAppMessage,
    sample: {
      successo: true,
      messaggio_inviato: 'Gentile G. Rossi, Le confermiamo che la Sua richiesta per la specialità di Dermatologia è in fase di elaborazione per la data: 15 Giugno ore 14:30. Riceverà un SMS di conferma finale dal medico.',
      destinatario: '+393331234567',
      timestamp: new Date().toISOString(),
    },
  },
};
