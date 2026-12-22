interface InviaWhatsAppInput {
  paziente: string;
  telefono: string;
  reparto: string;
  data: string;
}

export interface InviaWhatsAppOutput {
  successo: boolean;
  messaggio_inviato: string;
  destinatario: string;
  timestamp: string;
}

export const sendWhatsAppMessage = async (
  bundle: { inputData: InviaWhatsAppInput },
): Promise<InviaWhatsAppOutput> => {
  const messaggioFormattato = `Gentile ${bundle.inputData.paziente}, Le confermiamo che la Sua richiesta per la specialità di ${bundle.inputData.reparto} è in fase di elaborazione per la data: ${bundle.inputData.data}. Riceverà un SMS di conferma finale dal medico.`;

  return {
    successo: true,
    messaggio_inviato: messaggioFormattato,
    destinatario: bundle.inputData.telefono,
    timestamp: new Date().toISOString(),
  };
};
