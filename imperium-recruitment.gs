/**
 * IMPERIUM — recebimento de inscrições por Google Apps Script.
 * Configure em Configurações do projeto > Propriedades do script:
 *   IMPERIUM_ADMIN_EMAIL = endereço que receberá as inscrições
 *   DISCORD_WEBHOOK_URL  = (opcional) URL de um webhook novo do Discord
 */
function doGet() {
  return jsonResponse_({ ok: true, service: 'Imperium Recruitment', message: 'Endpoint ativo.' });
}

function doPost(e) {
  try {
    const params = readParams_(e);
    const required = ['nickname', 'phone', 'discord', 'mainClass'];
    const missing = required.filter(function (key) {
      return !String(params[key] || '').trim();
    });
    if (missing.length) {
      return jsonResponse_({ ok: false, error: 'Campos obrigatórios ausentes: ' + missing.join(', ') });
    }

    const properties = PropertiesService.getScriptProperties();
    const recipient = String(properties.getProperty('IMPERIUM_ADMIN_EMAIL') || '').trim();
    if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
      throw new Error('Configure IMPERIUM_ADMIN_EMAIL nas Propriedades do script.');
    }

    const fields = [
      ['Nickname no jogo', params.nickname],
      ['Celular', params.phone],
      ['Discord', params.discord],
      ['Nível / experiência', params.experience],
      ['Classe principal', params.mainClass],
      ['Já participou de outra guilda?', params.previousGuild],
      ['Frequência semanal', params.weekdays],
      ['Período de atividade', params.periods]
    ];
    const plainBody = 'Nova inscrição recebida pelo portal IMPERIUM\n\n' + fields.map(function (item) {
      return item[0] + ': ' + clean_(item[1]);
    }).join('\n');
    const htmlBody = '<h2>Nova inscrição — IMPERIUM</h2><table cellpadding="7" cellspacing="0" border="1" style="border-collapse:collapse">' +
      fields.map(function (item) {
        return '<tr><th align="left">' + escapeHtml_(item[0]) + '</th><td>' + escapeHtml_(clean_(item[1])) + '</td></tr>';
      }).join('') + '</table>';

    MailApp.sendEmail({
      to: recipient,
      subject: 'Nova inscrição de recrutamento — ' + clean_(params.nickname).slice(0, 60),
      body: plainBody,
      htmlBody: htmlBody,
      name: 'Imperium | Recrutamento'
    });

    // Discord é opcional. A falha do webhook não cancela o e-mail já enviado.
    const webhook = String(properties.getProperty('DISCORD_WEBHOOK_URL') || '').trim();
    if (webhook && /^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\//i.test(webhook)) {
      try {
        const payload = {
          username: 'Imperium | Recrutamento',
          embeds: [{
            title: 'Nova inscrição recebida',
            color: 14329120,
            fields: fields.map(function (item) {
              return { name: item[0], value: clean_(item[1]).slice(0, 1024) || 'Não informado', inline: false };
            }),
            footer: { text: 'Portal oficial de recrutamento IMPERIUM' }
          }]
        };
        const response = UrlFetchApp.fetch(webhook, {
          method: 'post', contentType: 'application/json',
          payload: JSON.stringify(payload), muteHttpExceptions: true
        });
        if (response.getResponseCode() < 200 || response.getResponseCode() >= 300) {
          console.error('Webhook Discord retornou HTTP ' + response.getResponseCode());
        }
      } catch (discordError) {
        console.error('Falha no envio ao Discord: ' + discordError.message);
      }
    }

    return jsonResponse_({ ok: true, message: 'Inscrição processada.' });
  } catch (error) {
    console.error('Erro no recebimento da inscrição: ' + error.stack);
    return jsonResponse_({ ok: false, error: error.message || String(error) });
  }
}

function testarEmail() {
  const recipient = String(PropertiesService.getScriptProperties().getProperty('IMPERIUM_ADMIN_EMAIL') || '').trim();
  if (!recipient) throw new Error('Configure IMPERIUM_ADMIN_EMAIL nas Propriedades do script.');
  MailApp.sendEmail(recipient, 'Teste de e-mail — IMPERIUM', 'O envio de e-mail do recrutamento está configurado corretamente.');
  return 'E-mail de teste enviado para ' + recipient;
}

function readParams_(e) {
  if (!e) throw new Error('Evento de requisição ausente. Execute doPost enviando o formulário pelo site; não rode doPost manualmente no editor.');
  if (e.parameter && Object.keys(e.parameter).length) return e.parameter;
  if (e.postData && e.postData.contents) {
    const contentType = String(e.postData.type || '').toLowerCase();
    if (contentType.indexOf('application/json') !== -1) return JSON.parse(e.postData.contents);
    return e.parameter || {};
  }
  return {};
}

function clean_(value) {
  return String(value == null ? '' : value).trim().slice(0, 1000) || 'Não informado';
}

function escapeHtml_(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
  });
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
