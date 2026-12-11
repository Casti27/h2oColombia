/* ============================================
   Cotizar — Solicitud de Producción de Bebida
   Arma un mensaje con las respuestas y lo abre en WhatsApp.
   ============================================ */

// Número que recibe las solicitudes (formato internacional, sin "+")
const WHATSAPP_NUMBER = "573232251350";

const ASESORIA = "No estoy seguro / necesito asesoría";

/*
  Definición de pasos y preguntas.
  type: text | tel | textarea | radio
  showIf: (respuestas) => boolean   → la pregunta solo aparece si se cumple
  other: true                       → agrega un campo "¿Cuál?" cuando se elige "Otro"
*/
const STEPS = [
  {
    title: "Autorización de datos",
    intro: "En cumplimiento de la Ley 1581 de 2012, al diligenciar este formulario autorizas a H2O Colombia S.A.S. a recolectar, almacenar y usar tus datos para evaluar tu propuesta, contactarte para asesoría previa y agendar la reunión presencial.",
    fields: [
      { id: "consent", label: "¿Autorizas el tratamiento de tus datos personales bajo las condiciones mencionadas?", type: "radio", required: true, options: ["Sí", "No"], skipInMessage: true },
    ],
  },
  {
    title: "1. Datos del cliente y del proyecto",
    fields: [
      { id: "nombre", label: "Nombre completo", type: "text", required: true },
      { id: "telefono", label: "Teléfono de contacto", type: "tel", required: true },
      { id: "razon", label: "Razón social", type: "text", required: true },
      { id: "nit", label: "NIT", type: "text", required: true },
      { id: "direccion", label: "Dirección", type: "text", required: true },
      { id: "marca", label: "Nombre del producto o de la marca (si lo tienes)", type: "text" },
      { id: "tipoBebida", label: "Tipo de bebida", type: "radio", required: true, other: true,
        options: ["Bebida hidratante / electrolitos", "Bebida carbonatada / gaseosa / saborizada", "Jugo / néctar", "Té", "Otro"] },
      { id: "volumen", label: "Volumen estimado de producción", placeholder: "Ej: 10.000 botellas por mes, o \"es una prueba piloto\"", type: "text", required: true },
      { id: "mercado", label: "¿El producto es para mercado nacional o para exportación?", type: "radio", required: true, options: ["Nacional", "Exportación", "Ambos"] },
    ],
  },
  {
    title: "2. Etapa de tu proyecto",
    fields: [
      { id: "etapa", label: "¿En qué etapa está tu proyecto?", type: "radio", required: true,
        options: ["Ya tengo fórmula, PET, etiqueta y todo definido", "Tengo la idea pero necesito asesoría en algunas partes", "Solo tengo la idea, necesito asesoría completa"] },
    ],
  },
  {
    title: "3. Características de la bebida",
    fields: [
      { id: "azucar", label: "¿La bebida lleva azúcar?", type: "radio", required: true,
        options: ["Con azúcar", "Sin azúcar (endulzante natural)", "Sin azúcar (endulzante artificial)", ASESORIA] },
      { id: "sabores", label: "Sabor(es) deseado(s)", type: "text", required: true },
      { id: "gas", label: "¿La bebida requiere carbonatación (gas)?", type: "radio", required: true, options: ["Sí", "No", ASESORIA] },
      { id: "nivelGas", label: "¿Qué nivel de carbonatación buscas?", type: "radio",
        options: ["Bajo", "Medio", "Alto", "No lo sé, necesito asesoría"], showIf: (a) => a.gas === "Sí" },
      { id: "vidaUtil", label: "Vida útil deseada del producto", placeholder: "Ej: 6 meses, 1 año. Si no lo sabes, escribe \"necesito asesoría\"", type: "text", required: true },
      { id: "aditivos", label: "¿Requiere otros aditivos? (vitaminas, electrolitos, preservantes, etc.)", placeholder: "Descríbelos o escribe \"No\"", type: "textarea" },
    ],
  },
  {
    title: "4. Formulación de la bebida",
    fields: [
      { id: "formula", label: "¿Ya cuentas con la fórmula de tu bebida?", type: "radio", required: true,
        options: ["Sí, ya tengo la fórmula desarrollada", "No, necesito que se desarrolle / necesito asesoría"] },
      { id: "formulaLink", label: "Link de la fórmula (opcional)", placeholder: "Link de Google Drive con acceso \"cualquiera con el link\"", type: "text",
        hint: "También puedes enviar el archivo directamente en el chat de WhatsApp.",
        showIf: (a) => a.formula === "Sí, ya tengo la fórmula desarrollada" },
    ],
  },
  {
    title: "5. Envase (PET)",
    fields: [
      { id: "pet", label: "¿Ya tienes definido el envase (PET)?", type: "radio", required: true,
        options: ["Sí, ya está definido", "No, necesito asesoría para elegirlo"] },
      { id: "petTamano", label: "Tamaño / capacidad del envase (ml)", type: "text", showIf: (a) => a.pet === "Sí, ya está definido" },
      { id: "petGrosor", label: "Grosor del PET (si lo conoces)", type: "text", showIf: (a) => a.pet === "Sí, ya está definido" },
      { id: "petForma", label: "Forma del envase (estándar, personalizada, etc.)", type: "text", showIf: (a) => a.pet === "Sí, ya está definido" },
      { id: "petColor", label: "Color del envase", type: "text", showIf: (a) => a.pet === "Sí, ya está definido" },
    ],
  },
  {
    title: "6. Tapa",
    fields: [
      { id: "tapaTamano", label: "Tamaño de tapa", type: "radio", required: true, options: ["28mm", "33mm", "48mm"] },
      { id: "tapaColor", label: "Color de tapa", type: "text", required: true },
      { id: "tapaTipo", label: "Tipo de tapa", type: "radio", required: true,
        options: ["Rosca normal", "Deportiva (sport cap)", "Flip top", "Otro / no estoy seguro"] },
    ],
  },
  {
    title: "7. Etiqueta",
    fields: [
      { id: "arte", label: "¿Ya cuentas con el diseño/arte de tu etiqueta?", type: "radio", required: true,
        options: ["Sí, lo tengo listo", "No, necesito apoyo de diseño"] },
      { id: "arteLink", label: "Link del arte (opcional)", placeholder: "Link de Google Drive con acceso \"cualquiera con el link\"", type: "text",
        hint: "También puedes enviar el archivo directamente en el chat de WhatsApp.",
        showIf: (a) => a.arte === "Sí, lo tengo listo" },
      { id: "etiquetaTipo", label: "Tipo de etiqueta", type: "radio", required: true,
        options: ["OPP/WA (plástico resistente, ideal para botellas de agua/refresco)", "Autoadhesiva (tipo sticker tradicional)", "Funda termoencogible (se adapta al envase en 360°)", ASESORIA] },
    ],
  },
  {
    title: "8. Embalaje y estiba",
    fields: [
      { id: "embalaje", label: "Tipo de embalaje / paca", type: "radio", required: true,
        options: ["Caja de cartón", "Termoencogido (paca o fardo)", "Otro / necesito asesoría"] },
      { id: "botellasPaca", label: "Cantidad de botellas por paca (si lo sabes)", type: "text" },
      { id: "filasPaca", label: "Cantidad de filas / capas por paca (si lo sabes)", type: "text" },
      { id: "separador", label: "Tipo de separador entre filas", type: "radio", required: true, other: true,
        options: ["Solo cartón", "Cartón + plástico", "Otro", ASESORIA] },
      { id: "estiba", label: "Tipo de estiba / pallet", placeholder: "Estándar, especial para exportación, etc. Si no lo sabes, escribe \"necesito asesoría\"", type: "text", required: true },
    ],
  },
  {
    title: "9. Servicios adicionales",
    fields: [
      { id: "bodega", label: "¿Requiere servicio de bodega / almacenaje?", type: "radio", required: true, options: ["Sí", "No"] },
      { id: "bodegaTiempo", label: "¿Por cuánto tiempo aproximadamente?", type: "text", showIf: (a) => a.bodega === "Sí" },
      { id: "transporte", label: "¿Requiere servicio de transporte / distribución?", type: "radio", required: true, options: ["Sí", "No"] },
      { id: "transporteDestino", label: "¿A qué destino(s)?", type: "text", showIf: (a) => a.transporte === "Sí" },
    ],
  },
  {
    title: "10. Información final",
    fields: [
      { id: "comentarios", label: "Comentarios adicionales o detalles que no se hayan cubierto", type: "textarea" },
      { id: "docsLink", label: "¿Tienes algún documento adicional? (cotización previa, producto de referencia, etc.)", placeholder: "Link de Drive si aplica", type: "text",
        hint: "También puedes enviar los archivos directamente en el chat de WhatsApp." },
    ],
  },
];

/* ─── Estado ─── */
const answers = {};
let current = 0;

const els = {
  form: document.getElementById("cotizarForm"),
  body: document.getElementById("stepBody"),
  title: document.getElementById("stepTitle"),
  intro: document.getElementById("stepIntro"),
  counter: document.getElementById("stepCounter"),
  bar: document.getElementById("progressBar"),
  back: document.getElementById("btnBack"),
  next: document.getElementById("btnNext"),
  error: document.getElementById("stepError"),
};

const isVisible = (f) => !f.showIf || f.showIf(answers);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderField(f) {
  const req = f.required ? ' <span class="req">*</span>' : "";
  const hint = f.hint ? `<small class="field-hint">${escapeHtml(f.hint)}</small>` : "";
  const val = answers[f.id] || "";
  let control = "";

  if (f.type === "radio") {
    control = `<div class="option-list">${f.options.map((o, i) => `
      <label class="option">
        <input type="radio" name="${f.id}" value="${escapeHtml(o)}" ${val === o ? "checked" : ""}>
        <span>${escapeHtml(o)}</span>
      </label>`).join("")}</div>`;
    if (f.other && val === "Otro") {
      control += `<input type="text" class="form-control mt-2" data-other="${f.id}" placeholder="¿Cuál?" value="${escapeHtml(answers[f.id + "Otro"] || "")}">`;
    }
  } else if (f.type === "textarea") {
    control = `<textarea class="form-control" name="${f.id}" rows="4" placeholder="${escapeHtml(f.placeholder || "")}">${escapeHtml(val)}</textarea>`;
  } else {
    control = `<input type="${f.type}" class="form-control" name="${f.id}" placeholder="${escapeHtml(f.placeholder || "")}" value="${escapeHtml(val)}">`;
  }

  return `<div class="field" data-field="${f.id}">
    <label class="form-label">${escapeHtml(f.label)}${req}</label>
    ${control}${hint}
  </div>`;
}

function render() {
  const step = STEPS[current];
  els.title.textContent = step.title;
  els.intro.textContent = step.intro || "";
  els.intro.hidden = !step.intro;
  els.body.innerHTML = step.fields.filter(isVisible).map(renderField).join("");
  els.counter.textContent = `Paso ${current + 1} de ${STEPS.length}`;
  els.bar.style.width = `${((current + 1) / STEPS.length) * 100}%`;
  els.back.hidden = current === 0;
  els.next.innerHTML = current === STEPS.length - 1 ? WA_ICON + " Enviar por WhatsApp" : "Siguiente";
  els.next.classList.toggle("btn-wa", current === STEPS.length - 1);
  els.error.hidden = true;
}

// Guarda lo que hay en pantalla y re-renderiza si cambia algo que muestra/oculta preguntas
els.body.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.other) { answers[t.dataset.other + "Otro"] = t.value; return; }
  if (!t.name) return;
  const before = STEPS[current].fields.filter(isVisible).length;
  const hadOther = answers[t.name] === "Otro";
  answers[t.name] = t.value;
  if (t.type === "radio") {
    t.closest(".field").classList.remove("invalid");
    const after = STEPS[current].fields.filter(isVisible).length;
    if (before !== after || hadOther !== (t.value === "Otro")) render();
  }
});

function validate() {
  let ok = true;
  STEPS[current].fields.filter(isVisible).forEach((f) => {
    const wrap = els.body.querySelector(`[data-field="${f.id}"]`);
    let filled = (answers[f.id] || "").trim() !== "";
    if (filled && f.other && answers[f.id] === "Otro") filled = (answers[f.id + "Otro"] || "").trim() !== "";
    const bad = f.required && !filled;
    wrap.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });

  if (ok && current === 0 && answers.consent === "No") {
    els.error.textContent = "Para continuar necesitamos tu autorización. Si prefieres, puedes escribirnos directamente por WhatsApp.";
    els.error.hidden = false;
    return false;
  }
  els.error.textContent = "Por favor completa los campos obligatorios (*).";
  els.error.hidden = ok;
  return ok;
}

function buildMessage() {
  const lines = ["*Solicitud de Producción de Bebida - Cliente Nuevo*", "(Enviado desde h2ocolombia.com)", ""];
  STEPS.forEach((step) => {
    const rows = step.fields
      .filter((f) => !f.skipInMessage && isVisible(f))
      .map((f) => {
        let v = (answers[f.id] || "").trim();
        if (f.other && v === "Otro" && answers[f.id + "Otro"]) v = `Otro: ${answers[f.id + "Otro"].trim()}`;
        return v ? `• ${f.label.replace(/\s*\(.*?\)\s*$/, "")}: ${v}` : null;
      })
      .filter(Boolean);
    if (rows.length) lines.push(`*${step.title}*`, ...rows, "");
  });
  lines.push("✅ Autorizo el tratamiento de mis datos personales (Ley 1581 de 2012).");
  return lines.join("\n");
}

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;
  if (current < STEPS.length - 1) {
    current++;
    render();
    els.form.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
  window.open(url, "_blank", "noopener");

  // Reemplaza el formulario por la pantalla de agradecimiento
  const done = document.getElementById("donePanel");
  document.getElementById("waRetry").href = url;
  els.form.hidden = true;
  done.hidden = false;
  done.scrollIntoView({ behavior: "smooth", block: "start" });
});

els.back.addEventListener("click", () => {
  if (current > 0) { current--; render(); }
});

const WA_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.82 11.82 0 0012.05 0zm5.422 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.096 3.2 5.077 4.487 2.98 1.287 2.98.858 3.517.81.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>';

render();
