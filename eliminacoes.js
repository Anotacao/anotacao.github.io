// ——————————————————————————————
// SECTION: ELIMINAÇÕES (Eliminations)
// ——————————————————————————————
function gerarTextoEliminacoes() {
  // Utility: safely get a value from the DOM or from formData as fallback
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  // Retrieve elimination-related values
  const localEliminacao = getValue("localEliminacao");   // Where the elimination occurs (toilet, diaper, etc.)
  const viaFezes = getValue("viaFezes");                 // Route/type of feces elimination
  const aspectoFezes = getValue("aspectoFezes");         // Feces appearance
  const viaDiurese = getValue("viaDiurese");             // Route/type of urination
  const aspectoDiurese = getValue("aspectoDiurese");     // Urine appearance
  const modoDiurese = getValue("modoDiurese");           // Mode/location of urination

  // Array to store generated sentence parts
  const sentences = [];

  // ——————————————————————————————
  // 1. ELIMINATION LOCATION
  // ——————————————————————————————
  switch (localEliminacao) {
    case "Banheiro":
      sentences.push("ELIMINAÇÕES EM WC");
      break;
    case "Fralda":
      sentences.push("ELIMINAÇÕES EM FRALDA");
      break;
    case "Banheiro e fralda":
      sentences.push("ELIMINAÇÕES EM WC E FRALDA PARA CONFORTO");
      break;
  }

  // ——————————————————————————————
  // 2. FEZES (Feces)
  // ——————————————————————————————
  const hasViaFezes = viaFezes && viaFezes !== "Selecione" && viaFezes !== "Espontânea";
  const hasAspectoFezes = aspectoFezes && aspectoFezes !== "Selecione" && aspectoFezes !== "Normal";

  if (hasViaFezes || hasAspectoFezes) {
    let fraseFezes = "FEZES";

    // Add route (colostomy, ileostomy, etc.)
    if (hasViaFezes) {
      fraseFezes += ` POR ${viaFezes.toUpperCase()}`;
    }

    // Add appearance (pastoso, semilíquido, etc.)
    if (hasAspectoFezes) {
      fraseFezes += `, ASPECTO ${aspectoFezes.toUpperCase()}`;
    }

    sentences.push(fraseFezes);
  }

  // ——————————————————————————————
  // 3. DIURESE (Urination)
  // ——————————————————————————————
  const hasViaDiurese = viaDiurese && viaDiurese !== "Selecione" && viaDiurese !== "Espontânea";
  const hasAspectoDiurese = aspectoDiurese && aspectoDiurese !== "Selecione" && aspectoDiurese !== "Clara";
  const hasModoDiurese = modoDiurese && modoDiurese !== "Selecione" && modoDiurese !== "Banheiro";

  if (hasViaDiurese || hasModoDiurese || hasAspectoDiurese) {
    let fraseDiurese = "DIURESE";

    // Add route (catheter, etc.)
    if (hasViaDiurese) {
      fraseDiurese += ` POR ${viaDiurese.toUpperCase()}`;
    }

    // Add mode/location (toilet, diaper, etc.)
    if (hasModoDiurese) {
      fraseDiurese += `, REALIZADA EM ${modoDiurese.toUpperCase()}`;
    }

    // Add aspect (turva, hemática, etc.)
    if (hasAspectoDiurese) {
      fraseDiurese += `, ASPECTO ${aspectoDiurese.toUpperCase()}`;
    }

    sentences.push(fraseDiurese);
  }

  // ——————————————————————————————
  // 4. Return assembled text
  // ——————————————————————————————
  return sentences.join(" . ");
}
