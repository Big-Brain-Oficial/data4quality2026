"use strict";

// Bloques de evidencia. Cada uno lee sus datos embebidos y calcula lo que muestra.
// Dos años de fallas informadas al Parlamento británico.
(() => {
  const data = embedded("uk-data");
  const banks = data.banks;
  const withHours = banks.filter(bank => bank.hours !== null);
  const incidentTotal = banks.reduce((sum, bank) => sum + bank.incidents, 0);
  if (incidentTotal !== data.total.incidents) {
    console.error(`uk-data: las entidades suman ${incidentTotal} incidentes y el total publicado es ${data.total.incidents}.`);
  }

  const hours = data.total.hours_at_least;
  // Las cifras se leen en cadena: cada flecha dice cómo se relaciona con la siguiente.
  function link(text) {
    const item = node("span", "uk-link");
    const arrow = node("span", "uk-arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    item.append(node("span", "", text), arrow);
    return item;
  }

  byId("uk-total").append(
    node("strong", "", `${integer.format(incidentTotal)} incidentes`), " ",
    link("sumaron al menos"), " ",
    node("strong", "", `${integer.format(hours)} horas`), " ",
    link("equivalen a"), " ",
    node("strong", "", `≈ ${decimal.format(hours / 24)} días`)
  );
  byId("uk-caveat").textContent = `${data.excluded.text} Cada banco define «incidente» de forma distinta: HSBC, por ejemplo, separa «falla» de «degradación».`;

  let sort = "incidents";
  let unit = "hours";

  function time(value) {
    if (value === null) return "sin dato";
    return unit === "hours" ? `${decimal.format(value)} h` : `${decimal.format(value / 24)} días`;
  }

  const incidentsLabel = bank => countLabel(bank.incidents, "incidente", "incidentes");

  // Puesto dentro de una lista: los empates comparten número.
  function rank(bank, list, field) {
    return 1 + list.filter(other => other[field] > bank[field]).length;
  }

  function render() {
    const byHours = sort === "hours";
    const field = byHours ? "hours" : "incidents";
    const ordered = [...(byHours ? withHours : banks)].sort((a, b) => b[field] - a[field]);
    const largest = ordered[0][field];

    byId("uk-bars").replaceChildren(...ordered.map(bank => {
      const row = node("li", "uk-row");
      const label = node("span", "bar-label");
      label.append(node("span", "", bank.name), node("strong", "", byHours ? time(bank.hours) : incidentsLabel(bank)));
      const track = node("span", "track");
      track.setAttribute("aria-hidden", "true");
      const fill = node("span", "fill");
      fill.style.setProperty("--amount", `${bank[field] / largest * 100}%`);
      track.append(fill);
      let detail = byHours ? incidentsLabel(bank) : `Tiempo: ${time(bank.hours)}`;
      if (bank.method && bank.hours !== null) detail += ` · ${bank.method.short}`;
      row.append(label, track, node("span", "small", detail));
      return row;
    }));

    const coverage = byId("uk-coverage");
    coverage.hidden = !byHours;
    coverage.textContent = `${withHours.length} de ${banks.length} entidades informan horas en las fuentes que pudimos leer. No se suman: las ${integer.format(hours)} horas son el total publicado para las ${banks.length}.`;

    const leader = ordered[0];
    let reading;
    if (byHours) {
      reading = `Por horas, primero ${leader.name}: ${time(leader.hours)} en ${incidentsLabel(leader)}. En cantidad de incidentes está en el puesto ${rank(leader, banks, "incidents")} de ${banks.length}.`;
    } else {
      reading = `Por incidentes, primero ${leader.name}: ${incidentsLabel(leader)}. `;
      reading += leader.hours === null
        ? "No tenemos sus horas."
        : `En tiempo (${time(leader.hours)}) está en el puesto ${rank(leader, withHours, "hours")} de las ${withHours.length} con dato.`;
    }
    byId("uk-reading").textContent = reading;
  }

  setSegment("uk-sort", "sort", value => { sort = value; render(); });
  setSegment("uk-unit", "unit", value => { unit = value; render(); });
  render();

  for (const bank of banks.filter(item => item.method)) {
    const item = node("li", "");
    item.append(node("strong", "", `${bank.name}. `), node("span", "", `${bank.method.text} `), externalLink(bank.method.source, "Ver la carta"));
    byId("uk-method").append(item);
  }
  const missing = banks.filter(bank => bank.hours === null).map(bank => bank.name);
  if (missing.length) {
    byId("uk-method").append(node("li", "", `Sin dato de horas: ${new Intl.ListFormat("es-AR").format(missing)}.`));
  }
})();
