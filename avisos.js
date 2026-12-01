"use strict";

// Avisos publicados por Mercado Pago: una casilla por aviso, apilada por día.
(() => {
  const initials = { point: "P", qr: "Q", online: "O", notifications: "N", payments: "A" };
  const scopes = [["sample", "Todos"], ["ar", "Argentina"], ["other", "Otros países"], ["all", "Todos los sitios"], ["unspecified", "Sin país"]];
  const timeZone = "America/Argentina/Buenos_Aires";
  const dayMonth = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "numeric", timeZone });
  const hourMinute = new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
  const date = value => dayMonth.format(new Date(value));
  const time = value => hourMinute.format(new Date(value));
  const when = value => `${date(value)} a las ${time(value)}`;
  const oldestFirst = (a, b) => Date.parse(a.reported) - Date.parse(b.reported);
  const records = [...incidents].sort(oldestFirst);
  const noticeUrl = record => `https://status.mercadopago.com/incidents/${record.id}`;
  // Los horarios publicados ya vienen en hora argentina: el día es el comienzo del texto.
  const dayOf = record => record.reported.slice(0, 10);

  // Todos los días del período, también los que no tuvieron avisos.
  const noon = record => Date.parse(`${dayOf(record)}T12:00:00-03:00`);
  const days = [];
  for (let day = noon(records[0]); day <= noon(records[records.length - 1]); day += 24 * 60 * 60 * 1000) {
    days.push(new Date(day).toISOString().slice(0, 10));
  }

  function place(record) {
    if (record.market) return record.market.replace(/\s*\(\w+\)$/, "");
    return record.scope === "all" ? "Todos los sitios" : "Sin país indicado";
  }

  const detail = byId("aviso-detail");

  function showSummary(selection) {
    const daysWithNotices = new Set(selection.map(dayOf)).size;
    detail.replaceChildren(
      node("strong", "", `Hubo avisos en ${daysWithNotices} de ${days.length} días.`),
      node("span", "", `${countLabel(selection.length, "aviso", "avisos")} en esta selección. Elegí una casilla para leer uno.`)
    );
  }

  function showNotice(record) {
    detail.replaceChildren(
      node("strong", "", record.title),
      node("span", "", `${services[record.service].label} · ${place(record)}`),
      node("span", "", `Publicado el ${when(record.reported)} y cerrado el ${when(record.resolved)} (hora de Argentina).`),
      node("span", "", `Duración publicada: ${duration(record.minutes)}.`),
      externalLink(noticeUrl(record), "Ver el aviso en Mercado Pago")
    );
  }

  function render(scope) {
    const selection = [...scopedRecords(scope)].sort(oldestFirst);
    const cells = [];
    byId("aviso-grid").replaceChildren(...days.map((day, index) => {
      const column = node("div", "notice-day");
      // Las columnas caen en orden, de izquierda a derecha.
      column.style.setProperty("--column", index);
      const stack = node("div", "notice-stack");
      for (const record of selection.filter(item => dayOf(item) === day)) {
        const cell = button("notice-cell notice-chip", initials[record.service]);
        cell.style.setProperty("--chip", services[record.service].color);
        cell.setAttribute("aria-label", `${date(record.reported)}, ${time(record.reported)}: ${services[record.service].label}, ${place(record)}`);
        press(cell, false);
        cell.addEventListener("click", () => {
          for (const other of cells) press(other, other === cell);
          showNotice(record);
        });
        cells.push(cell);
        stack.append(cell);
      }
      const label = node("span", "notice-date", String(Number(day.slice(8))));
      label.setAttribute("aria-hidden", "true");
      column.append(stack, label);
      return column;
    }));
    showSummary(selection);
  }

  byId("aviso-intro").textContent = `Reunimos ${records.length} avisos que Mercado Pago publicó en su página de estado entre el ${date(records[0].reported)} y el ${date(records[records.length - 1].reported)}, de Argentina y de otros alcances.`;
  byId("aviso-grid").style.setProperty("--days", days.length);

  for (const [scope, label] of scopes) {
    const option = button("", `${label} (${scopedRecords(scope).length})`);
    option.dataset.scope = scope;
    press(option, scope === "sample");
    byId("aviso-scope").append(option);
  }
  setSegment("aviso-scope", "scope", render);

  for (const [service, initial] of Object.entries(initials)) {
    const item = node("li", "");
    const chip = node("span", "notice-chip", initial);
    chip.style.setProperty("--chip", services[service].color);
    item.append(chip, node("span", "", services[service].label));
    byId("aviso-key").append(item);
  }

  render("sample");

  for (const limit of [
    "Son los intervalos que publicó la empresa. No miden el tiempo real de caída ni cuántas personas afectaron.",
    "«Anomalía en la aprobación de pagos» no significa que todos los cobros fallen."
  ]) byId("aviso-limits").append(node("li", "", limit));

  for (const record of records) {
    const item = node("li", "");
    item.append(
      externalLink(noticeUrl(record), record.title),
      node("span", "small", `${services[record.service].label} · ${place(record)}. Publicado el ${when(record.reported)} y cerrado el ${when(record.resolved)}. Duración: ${duration(record.minutes)}.`)
    );
    byId("aviso-list").append(item);
  }
})();
