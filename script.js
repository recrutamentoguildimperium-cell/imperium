document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("recruitment-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const endpoint = (window.IMPERIUM_FORM_ENDPOINT || "").trim();
  if (!endpoint) {
    status.textContent = "O formulário ainda precisa ser conectado pela administração. Entre no Discord da IMPERIUM.";
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.innerHTML = "ENVIANDO CANDIDATURA...";
  status.textContent = "";
  try {
    const formData = new FormData(form);
    const selectedDays = formData.getAll("availableDays");
    formData.set("availability", selectedDays.length ? selectedDays.join(", ") : "Não informado");
    formData.delete("availableDays");
    const selectedPeriods = formData.getAll("availablePeriods");
    formData.set("periods", selectedPeriods.length ? selectedPeriods.join(", ") : "Não informado");
    formData.delete("availablePeriods");
    const data = new URLSearchParams(formData);
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: data.toString()
    });
    status.textContent = "Candidatura enviada! Entre também no Discord da IMPERIUM para acompanhar o recrutamento.";
    form.reset();
  } catch (error) {
    status.textContent = "Não foi possível enviar agora. Tente novamente ou fale com a administração no Discord.";
  } finally {
    submit.disabled = false;
    submit.innerHTML = '<span>✦</span> ENVIAR CANDIDATURA <b>→</b>';
  }
});


// Efeitos 3D leves e animações de entrada — sem bibliotecas externas.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = document.querySelectorAll(".tilt-card");
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.transform = `perspective(900px) rotateX(${(0.5-y)*6}deg) rotateY(${(x-0.5)*7}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
  const targets = document.querySelectorAll(".feature-card,.section-heading,.benefit-item,.ranking-card,#recruitment form,.join-panel");
  targets.forEach((el) => el.classList.add("reveal-on-scroll"));
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); currentObserver.unobserve(entry.target); }
      });
    }, { threshold:0.12, rootMargin:"0px 0px -35px 0px" });
    targets.forEach((el) => observer.observe(el));
  } else { targets.forEach((el) => el.classList.add("is-visible")); }
})();


// IMPERIUM: brasas animadas e parallax cinematográfico no banner.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const field = document.querySelector(".ember-field");
  if (field && !reduced) {
    const count = window.innerWidth < 620 ? 18 : 38;
    for (let i = 0; i < count; i++) {
      const ember = document.createElement("i");
      ember.className = "ember";
      ember.style.setProperty("--x", `${(i * 37.7) % 100}%`);
      ember.style.setProperty("--s", `${2 + (i % 4)}px`);
      ember.style.setProperty("--t", `${12 + (i % 13)}s`);
      ember.style.setProperty("--d", `${-((i * 1.73) % 24)}s`);
      ember.style.setProperty("--o", `${0.25 + (i % 5) * 0.12}`);
      ember.style.setProperty("--drift", `${((i % 2) ? 1 : -1) * (25 + (i % 7) * 12)}px`);
      field.appendChild(ember);
    }
  }

  const hero = document.querySelector(".hero");
  const heroInner = document.querySelector(".hero-inner");
  if (hero && heroInner && !reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      heroInner.style.transform = `perspective(1100px) rotateY(${px * 2.8}deg) rotateX(${-py * 2.2}deg)`;
    });
    hero.addEventListener("pointerleave", () => {
      heroInner.style.transform = "";
    });
  }
})();
