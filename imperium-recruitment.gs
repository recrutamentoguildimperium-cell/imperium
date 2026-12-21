
/**
 * IMPERIUM — recebimento de candidaturas.
 * Propriedades do script:
 *   IMPERIUM_ADMIN_EMAIL = e-mail administrativo (opcional)
 *   DISCORD_WEBHOOK_URL  = URL privada do webhook Discord (necessária para o Discord)
 */
function doGet() {
  return json_({ok:true, service:"Imperium Recruitment", message:"Endpoint ativo."});
}

function doPost(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  var required = ["nickname","phone","discord","mainClass"];
  var missing = required.filter(function(k){ return !String(p[k] || "").trim(); });
  if (missing.length) return json_({ok:false,error:"Campos obrigatórios ausentes: "+missing.join(", ")});

  var props = PropertiesService.getScriptProperties();
  var fields = [
    ["Nickname no jogo",p.nickname],
    ["Celular",p.phone],
    ["Discord",p.discord],
    ["Nível / experiência",p.experience],
    ["Classe principal",p.mainClass],
    ["Já participou de outra guilda?",p.previousGuild],
    ["Dias disponíveis",p.weekdays || p.availability],
    ["Períodos disponíveis",p.periods]
  ];
  var results = {email:"não configurado",discord:"não configurado"};

  var email = String(props.getProperty("IMPERIUM_ADMIN_EMAIL") || "").trim();
  if (email) {
    try {
      var body = "Nova candidatura — IMPERIUM\\n\\n" + fields.map(function(x){return x[0]+": "+clean_(x[1]);}).join("\\n");
      MailApp.sendEmail({to:email,subject:"Nova candidatura IMPERIUM — "+clean_(p.nickname),body:body,name:"Imperium | Recrutamento"});
      results.email = "enviado";
    } catch(err) {
      results.email = "erro: "+err.message;
      console.error("Falha no e-mail: "+err.stack);
    }
  }

  var webhook = String(props.getProperty("DISCORD_WEBHOOK_URL") || "").trim();
  if (webhook) {
    if (!/^https:\/\/(discord\\.com|discordapp\\.com)\\/api\\/webhooks\\//i.test(webhook)) {
      results.discord = "URL de webhook inválida";
      console.error("DISCORD_WEBHOOK_URL não parece ser um webhook válido.");
    } else {
      try {
        var payload = {
          username:"Imperium | Recrutamento",
          embeds:[{
            title:"Nova candidatura recebida",
            color:14329120,
            fields:fields.map(function(x){
              return {name:x[0],value:clean_(x[1]).slice(0,1024) || "Não informado",inline:false};
            }),
            footer:{text:"Portal oficial de recrutamento IMPERIUM"}
          }]
        };
        var response = UrlFetchApp.fetch(webhook,{
          method:"post",contentType:"application/json",
          payload:JSON.stringify(payload),muteHttpExceptions:true
        });
        var code = response.getResponseCode();
        results.discord = (code >= 200 && code < 300) ? "enviado" : "erro HTTP "+code;
        if (code < 200 || code >= 300) console.error("Discord webhook HTTP "+code+": "+response.getContentText());
      } catch(err) {
        results.discord = "erro: "+err.message;
        console.error("Falha no Discord: "+err.stack);
      }
    }
  }

  console.log("Resultado da candidatura: "+JSON.stringify(results));
  return json_( {ok:true,results:results} );
}

function clean_(v) {
  return String(v == null ? "" : v).trim().slice(0,1000) || "Não informado";
}
function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
