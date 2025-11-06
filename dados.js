// ——————————————————————————————
// Section: DADOS (Patient Information)
// ——————————————————————————————

/**
 * Generates the formatted "Dados" section text.
 * It gathers basic patient and room information (location, allergies, comorbidities, etc.)
 * and returns a structured summary string.
 */
function gerarTextoDados() {

  /**
   * Helper to safely retrieve a field’s value.
   * Checks DOM first, then falls back to formData.
   */
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  // ——————————————————————————————
  // Retrieve all relevant form fields
  // ——————————————————————————————
  const tipoSala     = getValue("tipoSala");
  const numeroSala   = getValue("numeroSala");
  const boxSala      = getValue("boxSala");
  const nome         = getValue("nomePaciente")?.trim() || "";
  const idadeRaw     = getValue("idadePaciente");
  const idade        = idadeRaw && !isNaN(idadeRaw) && Number(idadeRaw) > 0
                        ? Number(idadeRaw)
                        : null;
  const problema     = getValue("problemaAtual")?.trim() || "";
  const comorbidades = getValue("comorbidades")?.trim() || "";
  const alergias     = getValue("alergias")?.trim() || "";
  const acompanha    = getValue("acompanha");

  // Store final output lines
  const linhas = [];

  // ——————————————————————————————
  // (1) Header: Room information
  // ——————————————————————————————
  // Fix: "BOX" label is not added when it’s a "POLTRONA"
  if (tipoSala && tipoSala !== "Selecione a sala") {
    let cabecalho = `EMERGÊNCIA ADULTO - SALA ${tipoSala.toUpperCase()}`;

    if (numeroSala && numeroSala !== "Selecione") {
      cabecalho += ` ${numeroSala}`;
    }

    if (boxSala && boxSala !== "Selecione") {
      if (boxSala.includes("POLTRONA")) {
        cabecalho += ` - ${boxSala}`;  // No "BOX" prefix
      } else {
        cabecalho += ` - BOX ${boxSala}`; // Include "BOX"
      }
    }

    linhas.push(cabecalho);
  }

  // ——————————————————————————————
  // (2) Current problem
  // ——————————————————————————————
  if (problema) {
    linhas.push(`#ATUAL: ${problema.toUpperCase()}`);
  }

  // ——————————————————————————————
  // (3) Comorbidities
  // ——————————————————————————————
  if (comorbidades) {
    linhas.push(`#COMORBIDADES: ${comorbidades.toUpperCase()}`);
  }

  // ——————————————————————————————
  // (4) Allergies
  // ——————————————————————————————
  if (alergias) {
    linhas.push(`#ALERGIAS: ${alergias.toUpperCase()}`);
  }

  // ——————————————————————————————
  // (5) Patient data (name, age, companion)
  // ——————————————————————————————
  if (nome) {
    let pacienteTxt = `${nome.toUpperCase()}`;

    if (idade) {
      pacienteTxt += `, ${idade} ANOS`;
    }

    if (acompanha && acompanha !== "Selecione") {
      pacienteTxt += ` . ${acompanha === "Sim" ? "COM" : "SEM"} ACOMPANHANTE`;
    }

    linhas.push(pacienteTxt);
  }

  // Join all text blocks with double line breaks for readability
  return linhas.join("\n\n");
}
