// ======================================================
// 🔹 SECTION: VENTILAÇÃO (Ventilation Section)
// ======================================================

/**
 * Generates a formatted ventilation description based on
 * selected oxygen therapy type, flow rate, and breathing pattern.
 */
function gerarTextoVentilacao() {
  /**
   * Helper: retrieves a field's current value either from the DOM
   * or from `formData` if the element is not present.
   */
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  // Retrieve field values
  const tipoRaw = getValue("tipoOxigenoterapia");  // Oxygen therapy type
  const litros  = getValue("litrosOxigenio");      // Oxygen flow (L/min)
  const padrao  = getValue("padraoVentilatorio");  // Breathing pattern

  const componentes = []; // Holds all text components to be combined

  // --- Oxygen therapy type ---
  if (tipoRaw && tipoRaw !== "Selecione") {
    // Special case: Room Air
    if (tipoRaw.trim().toLowerCase() === "ar ambiente") {
      componentes.push("VENTILANDO EM AR AMBIENTE");
    } else {
      // Split value into "CODE - Description" parts
      const parts  = tipoRaw.split("-");
      const codigo = parts[0].trim();
      const desc   = (parts[1] || parts[0]).trim().toUpperCase();

      let textoTipo;

      // Build text according to ventilation code
      if (codigo === "ON") {
        textoTipo = `VENTILANDO POR ${desc} A ${litros} L/MIN`;
      } else if (codigo === "VNI") {
        textoTipo = `VENTILAÇÃO NÃO INVASIVA A ${litros} L/MIN`;
      } else {
        textoTipo = `VENTILANDO POR ${desc} A ${litros} L/MIN`;
      }

      componentes.push(textoTipo);
    }
  }

  // --- Breathing pattern ---
  if (padrao && padrao !== "Selecione") {
    componentes.push(padrao.toUpperCase());
  }

  // Combine all parts with a separator
  return componentes.length > 0 ? componentes.join(" . ") : "";
}
