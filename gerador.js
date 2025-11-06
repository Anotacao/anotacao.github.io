// ——————————————————————————————
// MAIN NOTE GENERATOR (Combines all sections into one clinical note)
// ——————————————————————————————
function GerarAnotacao() {
  // Locate output container and text area
  const container = document.getElementById("note-output");
  const notaOutputP = container?.querySelector("p");

  if (!notaOutputP) {
    console.error("Element '#note-output p' not found.");
    return;
  }

  // ——————————————————————————————
  // 1. Generate text for each section
  // ——————————————————————————————
  const dados = gerarTextoDados(); // Patient and admission data

  // Core clinical sections (Neurological, Respiratory, etc.)
  const secoesClinicalBasic = [
    gerarTextoNeurologico(),
    gerarTextoVentilacao(),
    gerarTextoDieta(),
    gerarTextoAcessos(),
    gerarTextoEliminacoes(),
    gerarTextoDeambulacao()
  ].filter(Boolean); // Remove empty or undefined sections

  // ——————————————————————————————
  // 2. Build final sections array
  // ——————————————————————————————
  const secoes = [];

  // Add general patient data (double line break after)
  if (dados) secoes.push(dados);

  // Add clinical sections (joined with a single line break)
  if (secoesClinicalBasic.length > 0) {
    secoes.push(secoesClinicalBasic.join("\n"));
  }

  // Add personalized care notes if available
  const cuidadosPersonalizados = gerarTextoCuidados();
  if (cuidadosPersonalizados) {
    secoes.push(cuidadosPersonalizados);
  }

  // Add default care notes only if user is currently in “Care” section
  if (isSecaoCuidados()) {
    secoes.push(gerarCuidadosPadrao());
  }

  // ——————————————————————————————
  // 3. Assemble the final note
  // ——————————————————————————————
  const notaFinal = secoes.length > 0
    ? secoes.join("\n\n") // Double line breaks between main sections
    : "O conteúdo da evolução será gerado aqui..."; // Placeholder when empty

  // Render note text into the output <p>
  notaOutputP.innerText = notaFinal;

  // Optional: Auto-scroll to the bottom (future improvement placeholder)
  // container.scrollTop = container.scrollHeight;
}

// ——————————————————————————————
// COPY NOTE TO CLIPBOARD
// ——————————————————————————————
function copyAnnotation() {
  const copyBtn = document.querySelector(".copy-button");
  const noteArea = document.getElementById("note-output");
  const text = noteArea.querySelector("p")?.innerText.trim() || "";

  // Prevent copying empty note
  if (!text) return alert("La anotación está vacía.");

  // Try copying to clipboard
  navigator.clipboard.writeText(text)
    .then(() => {
      // Visual feedback: temporarily change button text
      const original = copyBtn.textContent;
      copyBtn.textContent = "✅ Copiado!";
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 2000);
    })
    .catch(() => alert("Error al copiar la anotación."));
}
