"use strict";

// El camión de la mudanza recorre un camino al costado a medida que se scrollea la historia,
// hasta llegar a la casa en el final. Cada parada del camino lleva a una sección.
(() => {
  const trip = byId("trip");
  const stopList = byId("trip-stops");
  const bubble = byId("trip-bubble");

  const stops = [
    ["no-fue-un-dia", "Reino Unido"],
    ["y-aca", "Argentina"],
    ["escala", "En números"],
    ["disponibilidad", "El 99%"],
    ["nombre", "El cierre"]
  ].map(([id, label]) => {
    const section = byId(id);
    const dot = button("trip-stop");
    dot.setAttribute("aria-label", `Ir a: ${label}`);
    dot.append(node("span", "", label));
    dot.addEventListener("click", () => {
      // El viaje hasta la parada lo hace la página sola: no cuenta como scrollear rápido.
      guided = true;
      section.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "instant" : "smooth" });
      section.focus({ preventScroll: true });
    });
    const item = node("li", "");
    item.append(dot);
    stopList.append(item);
    return { section, label, dot, item };
  });

  let queued = false;
  let lastScroll = window.scrollY;
  let current = null;
  let restTimer = 0;
  let bubbleTimer = 0;

  // Easter egg: scrolleando muy rápido, para abajo o para arriba, el camión se vuelve un deportivo.
  const rushWindow = 400; // milisegundos que se miran hacia atrás
  const calmDelay = 1400; // milisegundos sin apuro para volver a ser camión
  let moves = [];
  let sportsTimer = 0;
  let guided = false;

  // «Muy rápido» es recorrer más de una pantalla en menos de 0,4 segundos.
  function checkRush(step) {
    if (guided) return;
    const now = performance.now();
    moves = moves.filter(move => now - move.at < rushWindow);
    // Un salto de golpe (un enlace, la tecla Inicio) no alcanza: cada cuadro suma como mucho un cuarto de pantalla.
    moves.push({ at: now, distance: Math.min(Math.abs(step), window.innerHeight * .25) });
    if (moves.reduce((sum, move) => sum + move.distance, 0) < window.innerHeight) return;
    trip.classList.add("sports");
    clearTimeout(sportsTimer);
    sportsTimer = setTimeout(() => trip.classList.remove("sports"), calmDelay);
  }

  function say(text) {
    bubble.textContent = text;
    trip.classList.add("talking");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => trip.classList.remove("talking"), 2200);
  }

  // El menú y el camino se oscurecen cuando detrás queda el fondo rosa oscuro.
  function dimControls() {
    const view = storyView.hidden ? worldView : storyView;
    const dark = view.querySelector(".on-dark");
    const top = dark?.offsetHeight ? dark.getBoundingClientRect().top : Infinity;
    document.body.classList.toggle("night", top < window.innerHeight - 40);
    trip.classList.toggle("night", top < window.innerHeight * .5);
  }

  function drive() {
    queued = false;
    dimControls();
    // Oculto (portada cerrada u otra vista): no hay recorrido.
    if (!stops[0].section.offsetHeight) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const scroll = window.scrollY;
    const progress = max > 0 ? Math.min(1, Math.max(0, scroll / max)) : 0;
    trip.style.setProperty("--progress", progress);

    // El camión mira hacia donde va.
    if (Math.abs(scroll - lastScroll) > 2) {
      checkRush(scroll - lastScroll);
      trip.classList.toggle("back", scroll < lastScroll);
      trip.classList.add("moving");
      clearTimeout(restTimer);
      restTimer = setTimeout(() => {
        trip.classList.remove("moving");
        guided = false;
      }, 180);
      lastScroll = scroll;
    }

    let reached = null;
    for (const stop of stops) {
      const top = stop.section.getBoundingClientRect().top + scroll;
      // La parada está donde queda el camión cuando el título llega al tercio de arriba.
      const place = Math.min(.95, Math.max(0, (top - window.innerHeight * .35) / max));
      stop.item.style.setProperty("--at", place);
      stop.item.classList.toggle("passed", progress >= place - .001);
      if (progress >= place - .001) reached = stop;
    }

    const arrived = progress > .995;
    const place = arrived ? "home" : reached;
    trip.classList.toggle("arrived", arrived);
    // En la llegada siempre mira hacia la casa, aunque la página se haya acomodado hacia arriba.
    if (arrived) trip.classList.remove("back");
    // En el tramo de las caídas el camión prende las balizas.
    trip.classList.toggle("hazard", !arrived && reached?.section.id === "disponibilidad");
    if (place === current) return;
    current = place;
    for (const stop of stops) {
      if (stop === reached) stop.dot.setAttribute("aria-current", "true");
      else stop.dot.removeAttribute("aria-current");
    }
    if (arrived) say("¡Llegaste!");
    else if (reached) say(reached.label);
    else trip.classList.remove("talking");
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(drive);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  // Si la persona toma el control durante un viaje guiado, vuelve a contar.
  for (const type of ["wheel", "touchstart", "keydown"]) {
    window.addEventListener(type, () => { guided = false; }, { passive: true });
  }
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  for (const view of [storyView, worldView]) new ResizeObserver(schedule).observe(view);
})();
