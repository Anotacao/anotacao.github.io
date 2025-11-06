// ——————————————————————————————
// Section: CUIDADOS (Patient Care)
// ——————————————————————————————

/**
 * Generates the clinical text for the "Cuidados" (Patient Care) section.
 * Returns the text entered by the user in the "acoesCuidados" field.
 */
function gerarTextoCuidados() {
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  const acoesCuidados = getValue("acoesCuidados");

  // Return the trimmed text if not empty
  if (acoesCuidados && acoesCuidados.trim()) {
    return `${acoesCuidados.trim()}`;
  }

  // Otherwise, return an empty string
  return "";
}

/**
 * Ensures that the "Cuidados" text field has a default message
 * automatically filled only when the patient’s name is present
 * and no previous content has been set.
 */
function ensureCuidadosContent() {
  const acoesCuidados = document.getElementById("acoesCuidados");
  if (!acoesCuidados) return;

  // ✅ New condition: only auto-fill if patient name is present
  const nome = getValue("nomePaciente")?.trim() || "";
  if (!nome) return; // skip if no patient name

  // If there’s already saved or existing content, don’t overwrite
  if (formData["acoesCuidados"] || acoesCuidados.value.trim()) {
    return;
  }

  // Default text automatically inserted for standard care actions
  const textoAutomatico = `ME APRESENTO E ME COLOCO À DISPOSIÇÃO;
CONFIRO PULSEIRA DE IDENTIFICAÇÃO;
REALIZO CONTROLE DE SINAIS VITAIS;
ORIENTO SOBRE PREVENÇÃO DE QUEDAS;
ORIENTO QUANTO AO USO DA CAMPAINHA SEMPRE QUE NECESSÁRIO;`;

  // Apply the default care text
  acoesCuidados.value = textoAutomatico;
  formData["acoesCuidados"] = textoAutomatico;
}

/**
 * Utility: Safely retrieves the value of an input by ID.
 * Used globally by multiple sections.
 */
function getValue(id) {
  const el = document.getElementById(id);
  return el ? el.value : (formData[id] || "");
}

// ——————————————————————————————
// Default care text generator (currently unused)
// ——————————————————————————————
function gerarCuidadosPadrao() {
  return [].join("\n");
}

// ——————————————————————————————
// Helper: Check if user is currently in "Cuidados" section
// ——————————————————————————————
function isSecaoCuidados() {
  // Detects if the "Cuidados" button is active in the UI
  const cuidadosBtn = document.querySelector('[onclick*="cuidados"]');
  return cuidadosBtn && cuidadosBtn.classList.contains('active');
}
