"use strict";

// The narrative and the detailed views share the same frozen records.
(() => {
  const rows = [...argentina].sort((a, b) => a.reported.localeCompare(b.reported));
  byId("story-scope").textContent = `Entre el 4 y el 24 de noviembre, Mercado Pago publicó ${rows.length} avisos sobre problemas para pagar en Argentina.`;
  byId("story-sample").textContent = `Revisamos ${incidents.length} avisos publicados entre el 4 y el 24 de noviembre de 2026. Para el reloj tomamos los ${rows.length} que la empresa identificó como argentinos.`;

  for (const [service, label] of [["point", "Point"], ["qr", "QR"]]) {
    const minutes = rows.filter(record => record.service === service).map(record => Math.round(record.minutes));
    if (!minutes.length) continue;
    const shortest = Math.min(...minutes);
    const longest = Math.max(...minutes);
    const range = shortest === longest ? `≈ ${shortest} min` : `${shortest}–${longest} min`;
    const comparison = node("span", "finding-comparison");
    comparison.append(node("span", "small", `${label} · ${countLabel(minutes.length, "aviso", "avisos")}`), node("strong", "", range));
    byId("story-finding").append(comparison);
  }

  const time = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Argentina/Buenos_Aires" });
  const marks = rows.map(record => {
    const source = node("li", "");
    source.append(
      externalLink(`https://status.mercadopago.com/incidents/${record.id}`, `${services[record.service].label} · ${record.title}`),
      node("span", "small", `Publicado el ${time.format(new Date(record.reported))}. Cerrado el ${time.format(new Date(record.resolved))}. Duración: ${duration(record.minutes)}.`)
    );
    byId("story-incident-detail").append(source);
    const mark = node("span", "clock-mark");
    byId("clock-marks").append(mark);
    return mark;
  });

  const presets = [...document.querySelectorAll(".clock-presets button")];
  function updateClock(selected) {
    const minutes = Number(selected.dataset.minute);
    const open = rows.filter(record => record.minutes > minutes).length;
    byId("story-readout").replaceChildren(
      node("strong", "clock-count", `${open} de ${rows.length}`),
      node("span", "", `avisos seguían abiertos después de ${selected.textContent}.`)
    );
    for (const preset of presets) press(preset, preset === selected);
    rows.forEach((record, index) => {
      const isOpen = record.minutes > minutes;
      marks[index].dataset.open = String(isOpen);
      marks[index].textContent = isOpen ? "…" : "✓";
    });
  }
  for (const preset of presets) preset.addEventListener("click", () => updateClock(preset));
  updateClock(presets.find(preset => preset.getAttribute("aria-pressed") === "true"));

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

  byId("download-evidence").addEventListener("click", () => {
    const evidence = {
      source: "https://status.mercadopago.com/api/v2/incidents.json",
      cutoff: "2026-11-26",
      period: { first_date: "2026-11-04", last_date: "2026-11-24", calendar_dates: 21 },
      timezone: "America/Argentina/Buenos_Aires",
      description: "Registros normalizados incorporados al sitio. No es la respuesta íntegra original de la API.",
      fields: { reported: "created_at de la API", resolved: "resolved_at de la API", service: "Categoría de servicio asignada al incidente", scope: "ar = Argentina (MLA); all = ALL SITES; unspecified = sin país; other = otro país" },
      formula: "minutes = (Date.parse(resolved) - Date.parse(reported)) / 60000",
      limitations: ["Muestra de avisos recientes, no monitoreo exhaustivo", "Intervalos publicados, no tiempo real de caída", "Sin datos de usuarios ni pagos afectados", "No permite estimar disponibilidad real"],
      incidents: embedded("incident-data")
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(evidence, null, 2)], { type: "application/json;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "mercado-pago-muestra-2026-11-26.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
