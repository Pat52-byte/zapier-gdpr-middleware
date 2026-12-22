export interface ChiamataConclusaPayload {
  call_id?: string;
  paziente_nome?: string;
  paziente_cognome?: string;
  paziente_telefono?: string;
  specialistica_richiesta?: string;
  data_proposta?: string;
  trascrizione_clinica_completa?: string;
}

export interface ChiamataConclusaOutput {
  id: string;
  paziente_visualizzazione: string;
  telefono?: string;
  dipartimento: string;
  data_appuntamento: string;
  note_interne_criptate: string;
}

export const handleVoiceWebhook = (payload: ChiamataConclusaPayload): ChiamataConclusaOutput[] => {
  const rawData = payload;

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
