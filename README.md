# IMPERIUM — Portal da guilda MU Online

## O que está incluído
- Página responsiva com identidade visual preta e dourada.
- Área de benefícios para membros ativos à noite.
- Rankings de PVP, resets e contribuição, com três posições por categoria.
- Formulário com classe principal (BK, SM, ELF, MG e DL), frequência semanal e período (manhã, tarde e noite).
- Integração do formulário com Google Apps Script e Discord.

## Atualizar os rankings semanalmente
Abra `script.js` e edite o bloco `const rankings` no início do arquivo. Em cada categoria, altere `name` e `score` dos três jogadores. Exemplo:

```js
{ title: "PVP", metric: "Destaque da semana", players: [
  {name: "NickDoJogador", score: "12 vitórias"},
  {name: "OutroNick", score: "9 vitórias"},
  {name: "TerceiroNick", score: "7 vitórias"}
]}
```

Salve e envie o `script.js` atualizado ao GitHub. Os três primeiros de cada categoria aparecem no site.

## Publicar no GitHub Pages
Envie os arquivos da pasta para a raiz do repositório, substituindo os arquivos antigos. Mantenha `imperium-banner.png` e `config.js`. No GitHub, confira em **Settings → Pages** se a publicação está configurada para a branch `main` e pasta `/ (root)`.

## Atualizar a integração de inscrições
O formulário agora envia os campos `mainClass`, `weekdays` e `periods`, além dos dados anteriores. Para que esses novos campos apareçam no Discord:
1. Crie um **novo webhook** em um canal privado de recrutamento do Discord. O webhook antigo estava incluído no arquivo anterior do projeto; por segurança, revogue-o e gere outro.
2. Abra o Google Apps Script que recebe as inscrições e substitua o código pelo conteúdo atualizado de `discord-webhook.gs`.
3. Cole a URL do novo webhook em `DISCORD_WEBHOOK_URL` no Apps Script.
4. Publique uma nova versão do Aplicativo da Web (Implantar → Gerenciar implantações → Editar → Nova versão → Implantar). Mantenha a mesma URL `/exec` se estiver atualizando a implantação existente.
5. Faça uma inscrição de teste e confirme que classe, dias e períodos aparecem no canal privado.

O `config.js` mantém o endpoint `/exec` que já estava configurado. Não compartilhe publicamente a URL do webhook do Discord.
