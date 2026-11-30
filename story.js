"use strict";

// Entrada de cada bloque, resumen del método y descarga de los datos que muestra la historia.
(() => {
  if ("IntersectionObserver" in window) {
    const storyBlocks = document.querySelectorAll("#vista-general > :is(.hero, .story-block, .story-data)");
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          reveal.unobserve(entry.target);
        }
      }
    }, { threshold: 0.06 });
    for (const block of storyBlocks) reveal.observe(block);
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
