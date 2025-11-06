// ——————————————————————————————
// SECTION: DEAMBULAÇÃO 
// ——————————————————————————————
function gerarTextoDeambulacao() {
  // Utility: safely get value from DOM or from formData fallback
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  // Retrieve values from form
  const deambula         = getValue("deambula");
  const dorsoEstado      = getValue("dorsoEstado");
  const aquacel          = getValue("Aquacel");
  const dataDorso        = getValue("dataDorso");
  const integridadeDorso = getValue("integridadeDorso");

  // Array to store text fragments for output
  const components = [];

  // ——————————————————————————————
  // 1. Ambulation state
  // ——————————————————————————————
  if (deambula && deambula !== "Selecione") {
    components.push(
      deambula === "Deambula" ? "DEAMBULA" : deambula.toUpperCase()
    );
  }

  // ——————————————————————————————
  // 2. Dorsal condition and dressing (Aquacel)
  // ——————————————————————————————
  if (dorsoEstado && dorsoEstado !== "Selecione") {
    // Start with dorsal state
    let textoDorso = dorsoEstado.toUpperCase();

    // If Aquacel dressing is applied
    if (aquacel === "Sim") {
      textoDorso += " COM CURATIVO AQUACEL";

      // Include dressing date if available
      if (dataDorso) {
        textoDorso += ` DATA ${new Date(dataDorso).toLocaleDateString("pt-BR")}`;
      }

      // Include wound integrity status
      if (integridadeDorso && integridadeDorso !== "Selecione") {
        textoDorso += `, CURATIVO ${integridadeDorso.toUpperCase()}`;
      }
    }

    components.push(textoDorso);

  // ——————————————————————————————
  // 3. If no dorsal state, but Aquacel is marked
  // ——————————————————————————————
  } else if (aquacel === "Sim") {
    let textoAqua = "CURATIVO AQUACEL";

    if (dataDorso) {
      textoAqua += ` DATA ${new Date(dataDorso).toLocaleDateString("pt-BR")}`;
    }

    if (integridadeDorso && integridadeDorso !== "Selecione") {
      textoAqua += `, CURATIVO ${integridadeDorso.toUpperCase()}`;
    }

    components.push(textoAqua);
  }

  // ——————————————————————————————
  // 4. Return final assembled text
  // ——————————————————————————————
  return components.length > 0 ? components.join(" . ") : "";
}
