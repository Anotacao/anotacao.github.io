// ======================================================
// 🔹 NEUROLOGICAL SECTION (Neurológico)
// ======================================================

/**
 * Generates the descriptive text for the "Neurological" section.
 * Pulls data from both the DOM and the stored `formData` object.
 * @returns {string} - The formatted neurological description text.
 */
function gerarTextoNeurologico() {
  // Helper to safely get field values from DOM or formData
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  // --- Retrieve consciousness level checkboxes (visible ones) ---
  let checkboxes = document.querySelectorAll('input[name="nivelConsciencia"]:checked');
  let conscienciaArray = Array.from(checkboxes).map(cb => cb.value.trim());

  // If no visible selections, use the stored formData state (offline restore)
  if (conscienciaArray.length === 0 && formData) {
    conscienciaArray = formData['nivelConsciencia'] || [];
  }

  // --- Get other neurological field values ---
  const verbalizacao = getValue("verbalizacao");
  const pupilas = getValue("pupilas");
  const dorPresente = getValue("dorPresente");
  const escalaDor = getValue("escalaDor");
  const valorDor = getValue("valorDor");

  const componentes = [];

  // --- Build formatted output text dynamically ---

  // Consciousness level
  if (conscienciaArray.length > 0) {
    componentes.push("PACIENTE " + conscienciaArray.map(s => s.toUpperCase()).join(", "));
  }

  // Verbal response
  if (verbalizacao && verbalizacao !== "Selecione") {
    if (verbalizacao === "Comunicativo") {
      componentes.push("COMUNICATIVO");
    } else {
      componentes.push(verbalizacao.toUpperCase());
    }
  }

  // Pupils description
  if (pupilas && pupilas !== "Selecione") {
    if (pupilas === "Isocóricas e fotorreagentes") {
      componentes.push("PUPILAS ISOCÓRICAS");
    } else {
      componentes.push(`PUPILAS ${pupilas.toUpperCase()}`);
    }
  }

  // Pain evaluation
  if (dorPresente === "Sim" && escalaDor && valorDor) {
    if (escalaDor === "DORMINDO" || escalaDor === "NÃO APLICA") {
      componentes.push(`DOR: ${escalaDor}`);
    } else {
      componentes.push(`DOR ${valorDor} AVALIADO NA ESCALA ${escalaDor}`);
    }
  } else if (dorPresente === "Não") {
    componentes.push("NEGA DOR NO MOMENTO");
  }

  // Final text output
  return componentes.length > 0 ? componentes.join(" . ") : "";
}



// ======================================================
// 🔹 CONSCIOUSNESS STATE RESTORATION
// ======================================================

/**
 * Restores previously saved checkbox states for "Consciência"
 * after section reload or navigation.
 */
function forceRestoreConsciencia() {
  setTimeout(() => {
    if (!formData['nivelConsciencia']) return;
    
    const valores = formData['nivelConsciencia'];
    const checkboxes = document.querySelectorAll(CONSCIENCIA_SELECTOR);
    
    // Reapply the checked state from saved data
    checkboxes.forEach(cb => {
      cb.checked = valores.includes(cb.value);
    });
    
    // Trigger 'change' event for each rechecked box
    checkboxes.forEach(cb => {
      if (cb.checked) {
        cb.dispatchEvent(new Event('change'));
      }
    });
  }, 22);
}



// ======================================================
// 🔹 ACTIVATE() INTERCEPTOR
// ======================================================

/**
 * Intercepts the original `activate()` function to ensure
 * that data restoration and state management are reapplied
 * when navigating to the neurological or care sections.
 */
function interceptActivate() {
  // Prevent multiple redefinitions
  if (typeof window.originalActivate === 'undefined' && typeof activate === 'function') {
    window.originalActivate = activate;
    
    window.activate = function(btn, key) {
      // Call the original activation logic
      window.originalActivate(btn, key);
      
      setTimeout(() => {
        // Special handling for "Cuidados" section
        if (key === "cuidados" && typeof ensureCuidadosContent === 'function') {
          ensureCuidadosContent();
        }
        
        // Always ensure data persistence is active
        attachStateSaver();
        loadSectionData();
        
        // Restore neurological consciousness state
        if (key === "neurologico") {
          forceRestoreConsciencia();
        }
        
        // Regenerate clinical note if available
        if (typeof GerarAnotacao === 'function') {
          GerarAnotacao();
        }
      }, 50);
    };
    
    // Replace the global activate function reference
    activate = window.activate;
  }
}



// ======================================================
// 🔹 INITIALIZATION FIX FOR CONSCIOUSNESS STATE
// ======================================================

/**
 * Ensures consciousness state restoration works correctly
 * if the neurological section is already active at load time.
 */
function initConscienciaFix() {
  interceptActivate();
  
  const neurologicoBtn = document.querySelector('button[onclick*="neurologico"]');
  if (neurologicoBtn && neurologicoBtn.classList.contains('active')) {
    setTimeout(() => {
      attachStateSaver();
      forceRestoreConsciencia();
    }, 100);
  }
}
