import { createZapierSdk } from "@zapier/zapier-sdk";
import { handleVoiceWebhook } from "./triggers/chiamata_conclusa.js";
import { sendWhatsAppMessage } from "./creates/invia_whatsapp.js";

async function main() {
  console.log("⚡ Clinica AI Middleware starter");

  const webhookPayload = {
    call_id: "call_123456",
    paziente_nome: "Gianluca",
    paziente_cognome: "Rossi",
    paziente_telefono: "+393331234567",
    specialistica_richiesta: "Dermatologia",
    data_proposta: "15 Giugno ore 14:30",
    trascrizione_clinica_completa:
      "Il paziente ha un forte sfogo cutaneo sulla mano destra da 3 giorni...",
  };

  const triggerOutput = handleVoiceWebhook(webhookPayload);
  console.log("✅ Webhook trigger output:");
  console.log(JSON.stringify(triggerOutput, null, 2));

  const actionInput = {
    inputData: {
      paziente: triggerOutput[0].paziente_visualizzazione,
      telefono: triggerOutput[0].telefono || "",
      reparto: triggerOutput[0].dipartimento,
      data: triggerOutput[0].data_appuntamento,
    },
  };

  const actionResult = await sendWhatsAppMessage(actionInput);
  console.log("✅ WhatsApp action result:");
  console.log(JSON.stringify(actionResult, null, 2));

  console.log("\n📌 Notes:");
  console.log("- This project currently implements the AI Voice trigger and WhatsApp action logic as local modules.");
  console.log("- The Zapier SDK dependency is installed and ready for future connection-based actions.");
  console.log("- Use `npm run dev` to run this demo flow locally.");
}

main().catch(console.error);
