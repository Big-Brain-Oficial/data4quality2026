"use strict";

// Disponibilidad: cuánto tiempo por año puede fallar un sistema según su porcentaje.
// Cada paso es una pantalla más del recorrido y se anima al llegar scrolleando.
(() => {
  const dayMinutes = 24 * 60;
  const yearDays = 365;
  const down = availability => (1 - availability / 100) * yearDays * dayMinutes;
  // El primer día que se pinta: queda cerca del centro de la grilla.
  const firstDay = 168;

  // Partes de una duración: [[3, "días"], [15, "h"], [36, "min"]].
  function parts(minutes) {
    const total = Math.round(minutes);
    const days = Math.floor(total / dayMinutes);
    const all = [
      [days, days === 1 ? "día" : "días"],
      [Math.floor(total % dayMinutes / 60), "h"],
      [total % 60, "min"]
    ];
    return all.filter(([amount]) => amount > 0);
  }

  function setUp(step) {
    const minutes = step.dataset.availability ? down(Number(step.dataset.availability)) : 0;
    // Desde dónde crece: el nivel anterior.
    const from = step.dataset.from ? down(Number(step.dataset.from)) : 1;
    const scatter = "scatter" in step.dataset;
    const bar = step.querySelector(".nines-bar span");
    const time = step.querySelector("[data-time]");
    const grid = step.querySelector(".nines-grid");
    const cells = grid ? Array.from({ length: yearDays }, () => node("span", "")) : [];
    grid?.append(...cells);

    // El lector de pantalla recibe el valor final; los números que corren son solo visuales.
    const counter = node("span", "");
    if (time) {
      counter.setAttribute("aria-hidden", "true");
      time.append(node("span", "sr-only", parts(minutes).map(([amount, unit]) => `${amount} ${unit}`).join(" ")), counter);
    }

    // Pinta los días caídos. «places» dice en qué casilla va cada día; sin él van seguidos.
    function paintYear(value, places) {
      const days = value / dayMinutes;
      for (const cell of cells) {
        cell.style.removeProperty("--fill");
        cell.classList.remove("down");
      }
      for (let index = 0; index < Math.ceil(days); index++) {
        const cell = cells[places ? places[index] : firstDay + index];
        cell.style.setProperty("--fill", Math.min(1, days - index));
        cell.classList.add("down");
      }
    }

    function paint(value) {
      counter.replaceChildren(...parts(value).map(([amount, unit]) => {
        const item = node("span", "", String(amount));
        item.append(node("small", "", unit));
        return item;
      }));
      bar?.style.setProperty("--amount", Math.min(1, value / dayMinutes));
      if (grid) paintYear(value);
    }

    let frame = 0;
    let hopTimer = 0;
    let playing = false;

    function stop() {
      cancelAnimationFrame(frame);
      clearInterval(hopTimer);
      playing = false;
    }

    // El número y el rojo crecen juntos, en escala logarítmica para que el salto se vea pasar.
    function count() {
      let start;
      const tick = now => {
        start ??= now;
        const progress = Math.min(1, (now - start) / 1400);
        const eased = 1 - (1 - progress) ** 3;
        paint(progress === 1 ? minutes : from * (minutes / from) ** eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    // Último paso: los días caídos saltan por el año y se detienen.
    function hop() {
      let hops = 0;
      hopTimer = setInterval(() => {
        const places = new Set();
        while (places.size < Math.ceil(minutes / dayMinutes)) places.add(Math.floor(Math.random() * yearDays));
        paintYear(minutes, [...places]);
        if (++hops === 7) clearInterval(hopTimer);
      }, 650);
    }

    return {
      play() {
        if (playing || !minutes || reducedMotion.matches) return;
        playing = true;
        if (scatter) hop();
        else count();
      },
      // Al salir de la pantalla vuelve al comienzo, para repetirse en la próxima pasada.
      reset() {
        stop();
        const still = reducedMotion.matches || scatter || !minutes;
        paint(still ? minutes : from);
      }
    };
  }

  const steps = new Map([...document.querySelectorAll(".nines-step")].map(step => [step, setUp(step)]));
  const resetAll = () => { for (const step of steps.values()) step.reset(); };
  resetAll();
  reducedMotion.addEventListener("change", resetAll);

  if (!("IntersectionObserver" in window)) {
    for (const step of steps.values()) step.play();
    return;
  }
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) steps.get(entry.target).reset();
      else if (entry.intersectionRatio >= .45) steps.get(entry.target).play();
    }
  }, { threshold: [0, .45] });
  for (const step of steps.keys()) watcher.observe(step);
})();
