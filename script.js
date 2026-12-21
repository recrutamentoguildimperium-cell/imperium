
document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("recruitment-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const endpoint = (window.IMPERIUM_FORM_ENDPOINT || "").trim();
  if (!endpoint) {
    status.textContent = "Formulário sem conexão. Entre no Discord da IMPERIUM.";
    return;
  }

  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "ENVIANDO...";
  status.textContent = "";

  try {
    const formData = new FormData(form);
    const days = formData.getAll("availableDays");
    const periods = formData.getAll("availablePeriods");

    // Os nomes são compatíveis com o Apps Script: weekdays e periods.
    formData.set("weekdays", days.length ? days.join(", ") : "Não informado");
    formData.set("availability", days.length ? days.join(", ") : "Não informado");
    formData.set("periods", periods.length ? periods.join(", ") : "Não informado");
    formData.delete("availableDays");
    formData.delete("availablePeriods");

    const body = new URLSearchParams();
    for (const [key, value] of formData.entries()) body.append(key, value);

    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},
      body: body.toString()
    });

    // no-cors não permite ao navegador ler a resposta do Apps Script.
    status.textContent = "Solicitação transmitida. A confirmação do recebimento deve ser verificada pela administração.";
    form.reset();
  } catch (error) {
    status.textContent = "Falha ao transmitir. Tente novamente ou fale com a administração no Discord.";
  } finally {
    submit.disabled = false;
    submit.innerHTML = '<span>✦</span> ENVIAR CANDIDATURA <b>→</b>';
  }
});
