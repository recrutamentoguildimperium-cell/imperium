/*
  IMPERIUM — receptor de inscrições para Discord.
  IMPORTANTE: gere um NOVO webhook no Discord e cole a URL abaixo.
  Depois publique uma nova versão deste Apps Script como Aplicativo da Web.
*/
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1583261339764138065/Em_tZV1YD9W346ae6Lx8lB1j92YAl0GIIxhkkR5F1vilvhwpnxK3uOglS38iqtmmn2Ll";

function doPost(e) {
  const p = e.parameter || {};
  const required = ["nickname", "phone", "discord", "mainClass"];
  if (required.some(k => !String(p[k] || "").trim())) {
    return ContentService.createTextOutput("Dados obrigatórios ausentes.");
  }
  const safe = value => String(value || "Não informado").slice(0, 900);
  const payload = {
    username: "Imperium | Recrutamento",
    embeds: [{
      title: "Nova inscrição recebida",
      color: 14329120,
      fields: [
        {name: "Nickname", value: safe(p.nickname), inline: true},
        {name: "Celular", value: safe(p.phone), inline: true},
        {name: "Discord", value: safe(p.discord), inline: true},
        {name: "Nível / experiência", value: safe(p.experience), inline: false},
        {name: "Classe principal", value: safe(p.mainClass), inline: true},
        {name: "Já participou de outra guilda?", value: safe(p.previousGuild), inline: true},
        {name: "Frequência semanal", value: safe(p.weekdays), inline: true},
        {name: "Período de atividade", value: safe(p.periods), inline: true}
      ],
      footer: {text: "Portal oficial de recrutamento IMPERIUM"}
    }]
  };
  UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, {method:"post", contentType:"application/json", payload:JSON.stringify(payload), muteHttpExceptions:true});
  return ContentService.createTextOutput("OK");
}
