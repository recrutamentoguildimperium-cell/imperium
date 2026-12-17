document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("recruitment-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const endpoint = (window.IMPERIUM_FORM_ENDPOINT || "").trim();

  if (!endpoint) {
    status.textContent = "O formulário ainda precisa ser conectado pela administração. Entre no Discord pelo botão acima.";
    return;
  }

  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "ENVIANDO...";
  status.textContent = "";

  try {
    const data = new URLSearchParams(new FormData(form));
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"},
      body: data.toString()
    });
    status.textContent = "Inscrição enviada! Entre também no Discord da IMPERIUM para acompanhar o recrutamento.";
    form.reset();
  } catch (error) {
    status.textContent = "Não foi possível enviar agora. Tente novamente ou fale com a administração no Discord.";
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'ENVIAR INSCRIÇÃO <b>→</b>';
  }
});
