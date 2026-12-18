document.getElementById("year").textContent = new Date().getFullYear();

// EDITE os nomes e pontuações abaixo para atualizar os rankings semanalmente.
// Use "—" quando ainda não houver um jogador definido.
const rankings = [
  { title: "PVP", metric: "Destaque da semana", players: [
    {name: "A definir", score: "TOP 1"}, {name: "A definir", score: "TOP 2"}, {name: "A definir", score: "TOP 3"}
  ]},
  { title: "RESETS", metric: "Maior número de resets", players: [
    {name: "A definir", score: "TOP 1"}, {name: "A definir", score: "TOP 2"}, {name: "A definir", score: "TOP 3"}
  ]},
  { title: "CONTRIBUIÇÃO", metric: "Maior contribuição", players: [
    {name: "A definir", score: "TOP 1"}, {name: "A definir", score: "TOP 2"}, {name: "A definir", score: "TOP 3"}
  ]}
];

const rankingGrid = document.getElementById("ranking-grid");
rankings.forEach(category => {
  const card = document.createElement("article");
  card.className = "ranking-card";
  const heading = document.createElement("h3");
  heading.textContent = category.title;
  card.appendChild(heading);
  const list = document.createElement("ol");
  category.players.slice(0, 3).forEach((player, index) => {
    const item = document.createElement("li");
    const number = document.createElement("span"); number.className = "rank-number"; number.textContent = `0${index + 1}`;
    const name = document.createElement("span"); name.className = "rank-name"; name.textContent = player.name;
    const score = document.createElement("span"); score.className = "rank-score"; score.textContent = player.score || "—";
    item.append(number, name, score); list.appendChild(item);
  });
  card.append(heading, list);
  rankingGrid.appendChild(card);
});

const form = document.getElementById("recruitment-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const endpoint = (window.IMPERIUM_FORM_ENDPOINT || "").trim();
  const periods = [...form.querySelectorAll('input[name="period"]:checked')].map(input => input.value);
  const weekdays = [...form.querySelectorAll('input[name="weekday"]:checked')].map(input => input.value);
  if (!periods.length) { status.textContent = "Selecione ao menos um período (manhã, tarde ou noite)."; return; }
  if (!endpoint) { status.textContent = "O formulário ainda precisa ser conectado pela administração. Entre no Discord pelo botão acima."; return; }

  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "ENVIANDO...";
  status.textContent = "";

  try {
    const data = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (key !== "weekday" && key !== "period") data.append(key, value);
    });
    data.set("weekdays", weekdays.length ? weekdays.join(", ") : "Não informado");
    data.set("periods", periods.join(", "));

    // Apps Script não oferece CORS confiável para leitura da resposta no navegador.
    // O POST simples evita preflight; a confirmação definitiva deve ser conferida
    // no e-mail e no histórico de execuções do Apps Script.
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: data.toString()
    });
    status.textContent = "Solicitação transmitida. O navegador não consegue confirmar o processamento; aguarde a confirmação da administração antes de enviar novamente.";
    form.reset();
  } catch (error) {
    console.error("Falha ao transmitir inscrição:", error);
    status.textContent = "Não foi possível transmitir a inscrição. Tente novamente ou fale com a administração no Discord.";
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'ENVIAR INSCRIÇÃO <b>→</b>';
  }
});
