# IMPERIUM — Site de recrutamento

## O que já está pronto
- Site responsivo em preto e dourado.
- Banner da identidade IMPERIUM.
- Formulário com nickname, celular, Discord, experiência, histórico de guilda, motivo e disponibilidade.
- Botões para o servidor: https://discord.gg/5PEFzyQ4G

## Publicar no GitHub Pages
1. Crie um repositório público no GitHub, por exemplo `imperium`.
2. Envie `index.html`, `style.css`, `script.js`, `config.js` e `imperium-banner.png` para a raiz.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.

## Conectar as inscrições ao Discord
O convite do Discord serve para as pessoas entrarem no servidor; ele não recebe os formulários.
Para enviar cada inscrição a um canal privado:
1. No Discord, crie um canal privado para a equipe de recrutamento.
2. Nas configurações desse canal, crie um webhook e copie a URL.
3. Abra [Google Apps Script](https://script.google.com/), crie um projeto e cole o conteúdo de `discord-webhook.gs`.
4. Substitua `COLE_AQUI_A_URL_DO_WEBHOOK` pela URL do webhook. Não coloque essa URL no site nem compartilhe publicamente.
5. Publique como **Aplicativo da Web**, executando como sua conta e com acesso para qualquer pessoa. Copie a URL terminada em `/exec`.
6. Abra `config.js` e substitua a string vazia pela URL `/exec`.
7. Envie o `config.js` atualizado ao GitHub.

**Importante:** teste primeiro com dados fictícios. Como o formulário pede celular, mantenha o canal de recrutamento privado, limite o acesso às pessoas responsáveis e só solicite esse dado se for realmente necessário. Para candidatos menores de idade, prefira não pedir telefone pessoal; o contato pelo Discord costuma ser suficiente.
