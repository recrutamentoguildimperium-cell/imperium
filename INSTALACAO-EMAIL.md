# Ativar recebimento de recrutamentos por e-mail

## 1. Configure o Apps Script
1. Abra o projeto Google Apps Script ligado à URL `/exec` que está no `config.js`.
2. Substitua o código antigo pelo arquivo `imperium-recruitment.gs` (ou copie todo o conteúdo dele para `Code.gs`).
3. No Apps Script, abra **Configurações do projeto → Propriedades do script → Adicionar propriedade**.
4. Crie `IMPERIUM_ADMIN_EMAIL` e informe o endereço que receberá as inscrições.
5. Opcional: crie `DISCORD_WEBHOOK_URL` com um webhook novo e privado do Discord. Se não configurar, o e-mail continuará funcionando normalmente.
6. Salve. No editor, selecione `testarEmail` e clique em **Executar**. Autorize as permissões solicitadas e confirme que o e-mail de teste chegou.
7. Clique em **Implantar → Gerenciar implantações → Editar** (ícone de lápis), escolha **Nova versão** e implante como Aplicativo da Web. A execução deve ser feita como você e o acesso deve permitir que qualquer pessoa acesse o formulário. Atualize a implantação existente para manter a URL `/exec`.

## 2. Atualize o GitHub Pages
Substitua os arquivos do repositório pelos arquivos desta pasta, mantendo `config.js` com a URL `/exec` da implantação. O `script.js` atualizado deixa de afirmar que o e-mail foi confirmado pelo navegador: com `no-cors`, o browser não consegue ler a resposta do Apps Script.

## 3. Teste real
1. Faça uma inscrição com dados de teste.
2. No Apps Script, abra **Execuções** e confirme que `doPost` terminou sem erro.
3. Confira a caixa de entrada, spam e promoções do endereço configurado.
4. Se não chegar, confira o erro em **Execuções**. Não publique webhook do Discord em repositório público.

## Observação sobre a confirmação na página
O envio entre GitHub Pages e Apps Script é cross-origin. A chamada `no-cors` transmite o POST, mas o navegador não pode ler o retorno do Apps Script. Portanto, a mensagem do site informa que a solicitação foi transmitida, não que o e-mail foi efetivamente entregue. A confirmação deve ser feita nas execuções do Apps Script e na caixa postal.
