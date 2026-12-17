/*
  IMPERIUM — receptor de inscrições para Discord.
  1) Crie um webhook em um canal privado de recrutamento no Discord.
  2) Cole a URL do webhook em DISCORD_WEBHOOK_URL abaixo.
  3) Publique este projeto como Aplicativo da Web, executando como você
     e permitindo acesso a qualquer pessoa.
  4) Copie a URL /exec para config.js no site.
*/
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1583250084731289774/1re1s6OQn6ri0gvQmnjyIyaiJ8Q0BDhE-R5_wS5sLtJr5gpuSDu88zU5ZcelZ3A_ided";

function doPost(e) {
  const p = e.parameter || {};
  const required = ["nickname", "phone", "discord"];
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
        {name: "Já participou de outra guilda?", value: safe(p.previousGuild), inline: true},
        {name: "Disponibilidade", value: safe(p.availability), inline: true},
        {name: "Por que deseja entrar?", value: safe(p.reason), inline: false}
      ],
      footer: {text: "Portal oficial de recrutamento IMPERIUM"}
    }]
  };

  UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  return ContentService.createTextOutput("OK");
}
