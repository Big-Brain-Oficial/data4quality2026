"use strict";

// Entrada de cada bloque, resumen del método y descarga de los datos que muestra la historia.
(() => {
  // Cuenta desde cero hasta la cifra que ya muestra el elemento y termina en el texto original.
  function countUp(item) {
    const text = item.textContent;
    const found = text.match(/\d[\d.]*(,\d+)?/);
    if (!found || reducedMotion.matches) return;
    const value = Number(found[0].replaceAll(".", "").replace(",", "."));
    const decimals = found[1] ? found[1].length - 1 : 0;
    const format = new Intl.NumberFormat("es-AR", { useGrouping: "always", minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    // Los lectores de pantalla no tienen que anunciar los valores intermedios.
    const live = item.closest("[aria-live]");
    const politeness = live?.getAttribute("aria-live");
    live?.setAttribute("aria-live", "off");
    let written = text;
    let start;
    const finish = () => setTimeout(() => live?.setAttribute("aria-live", politeness));
    const tick = now => {
      // Si otro control cambió el texto (por ejemplo, la unidad de tiempo), se deja de contar.
      if (item.textContent !== written) return finish();
      start ??= now;
      const progress = Math.min(1, (now - start) / 1400);
      const eased = 1 - (1 - progress) ** 3;
      written = progress === 1 ? text : text.replace(found[0], format.format(value * eased));
      item.textContent = written;
      if (progress < 1) requestAnimationFrame(tick);
      else finish();
    };
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          reveal.unobserve(entry.target);
          for (const number of entry.target.querySelectorAll("#uk-total strong, #qr-value, #trend-times")) countUp(number);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const item of document.querySelectorAll("#vista-general :is(.story-block:not(.nines), .nines-step) > *, #situacion-mundial :is(.page-heading, .globe-panel, .world-catalog) > *")) {
      item.classList.add("reveal");
      reveal.observe(item);
    }
    // El separador no sube: se traza de izquierda a derecha.
    for (const divider of document.querySelectorAll("#vista-general .divider")) {
      divider.classList.add("draw");
      reveal.observe(divider);
    }

    // Arriba de todo, con el celular a la vista, se esconde el menú inferior.
    new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("on-cover", entry.intersectionRatio > .85);
    }, { threshold: [0, .85, .9] }).observe(document.querySelector("#vista-general .phone"));
  }

  // El fondo llega al rosa fuerte justo donde empiezan los textos claros, mida lo que mida la historia.
  for (const view of [storyView, worldView]) {
    const firstDark = view.querySelector(".on-dark");
    // Una vista sin tramo oscuro no necesita calcular dónde empieza.
    if (!firstDark) continue;
    new ResizeObserver(() => {
      if (!firstDark.offsetHeight) return;
      const turn = firstDark.getBoundingClientRect().top - view.getBoundingClientRect().top;
      view.style.setProperty("--turn", `${Math.round(turn)}px`);
    }).observe(view);
  }

  const uk = embedded("uk-data");
  const notices = embedded("incident-data");
  const dates = notices.map(record => record.reported.slice(0, 10)).sort();
  const firstDate = dates[0];
  const lastDate = dates[dates.length - 1];
  const calendarDates = (Date.parse(lastDate) - Date.parse(firstDate)) / (24 * 60 * 60 * 1000) + 1;
  const dayMonth = date => `${Number(date.slice(8))}/${Number(date.slice(5, 7))}`;
  const banksWithHours = uk.banks.filter(bank => bank.hours !== null).length;
  const longest = incidents.reduce((top, record) => record.minutes > top.minutes ? record : top);

  byId("method-summary").textContent = `Argentina: ${notices.length} avisos que Mercado Pago publicó entre el ${dayMonth(firstDate)} y el ${dayMonth(lastDate)} de ${lastDate.slice(0, 4)}; la duración de cada uno va desde la publicación hasta el cierre. Reino Unido: cifras que el Parlamento pidió a ${uk.banks.length} entidades, tomadas de las notas de prensa enlazadas. Gráfico y pagos con QR: informes del Banco Central.`;

  byId("download-evidence").addEventListener("click", () => {
    const evidence = {
      description: "Datos embebidos en el sitio, con sus fuentes. No son las respuestas originales completas.",
      mercado_pago: {
        source: "https://status.mercadopago.com/api/v2/incidents.json",
        cutoff: "2026-11-26",
        period: { first_date: firstDate, last_date: lastDate, calendar_dates: calendarDates },
        timezone: "America/Argentina/Buenos_Aires",
        description: "Registros normalizados incorporados al sitio. No es la respuesta íntegra original de la API.",
        fields: { reported: "created_at de la API", resolved: "resolved_at de la API", service: "Categoría de servicio asignada al incidente", scope: "ar = Argentina (MLA); all = ALL SITES; unspecified = sin país; other = otro país" },
        formula: "minutes = (Date.parse(resolved) - Date.parse(reported)) / 60000",
        limitations: [
          "Muestra de avisos recientes, no monitoreo exhaustivo.",
          "Son intervalos publicados por la empresa, no el tiempo real de caída.",
          "Sin datos de personas ni pagos afectados.",
          `La muestra argentina es de ${argentina.length} avisos: no alcanza para comparar formas de pago ni para armar un ranking.`,
          `El aviso más largo (${duration(longest.minutes)}, ${dayMonth(longest.reported.slice(0, 10))}) es una demora en notificaciones a comercios, no un pago caído.`,
          "«Anomalía en la aprobación de pagos» no significa que todos los cobros fallen."
        ],
        incidents: notices
      },
      reino_unido: {
        limitations: [
          uk.excluded.text,
          "Cada entidad define «incidente» de forma distinta: el orden no es una comparación pareja.",
          `Solo ${banksWithHours} de ${uk.banks.length} entidades tienen horas en las fuentes consultadas; las demás figuran sin dato.`,
          "Los registros con status «verificar» no se pudieron confirmar en una fuente leída."
        ],
        data: uk
      }
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(evidence, null, 2)], { type: "application/json;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "data4quality-datos-y-metodo.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
