// ======================================================
// 🔹 ROOM TYPE HANDLER (Tipo de Sala / Box Selector)
// ======================================================

/**
 * Handles the update of available "Sala" and "Box" options
 * when the user changes the selected room type (tipo de sala).
 *
 * Each room type has its own configuration for available rooms and boxes.
 */
function handleTipoSalaChange() {
  // --- Configuration map for room types ---
  const configSalas = {
    UDC: {
      salas: [1, 2, 3, 4],
      box: ['POLTRONA 1', 'POLTRONA 2', 'POLTRONA 3', 'POLTRONA 4', 'POLTRONA 5']
    },
    MEDICAÇÃO: {
      salas: [],
      box: ['POLTRONA 1', 'POLTRONA 2', 'POLTRONA 3', 'POLTRONA 4', 'POLTRONA 5']
    },
    OBSERVAÇÃO: {
      salas: [1, 2, 3],
      box: [1, 2, 3, 4]
    },
    INTERMEDIARIA: { salas: [], box: [1, 2, 3, 4] },
    RESPIRATORIA:  { salas: [], box: [1, 2, 3, 4] },
    CARDIONEURO:   { salas: [], box: [1, 2, 3, 4] },
    VERMELHA:      { salas: [], box: [1, 2, 3, 4] },
    CARDIOLOGICA:  { salas: [], box: [1, 2, 3, 4] },
    ISOLAMENTO:    { salas: [15, 16], box: ['A', 'B'] }
  };

  // Get the selected type (uppercased for consistency)
  const tipo = this.value.toUpperCase();
  const cfg  = configSalas[tipo] || { salas: [], box: [] };

  // --- Populate "Sala" dropdown ---
  const numeroSala = document.getElementById('numeroSala');
  numeroSala.innerHTML = '<option disabled selected>Selecione</option>';
  numeroSala.disabled  = cfg.salas.length === 0;

  // Add room number options
  cfg.salas.forEach(n => {
    numeroSala.innerHTML += `<option>${n}</option>`;
  });

  // --- Populate "Box" dropdown ---
  const boxSala = document.getElementById('boxSala');
  boxSala.innerHTML = '<option disabled selected>Selecione</option>';
  boxSala.disabled  = cfg.box.length === 0;

  // Add box options
  cfg.box.forEach(b => {
    boxSala.innerHTML += `<option>${b}</option>`;
  });
}



/**
 * Attaches the listener that monitors changes in "tipoSala".
 * Ensures that the event is not duplicated by removing any old listeners first.
 */
function attachSalaListener() {
  const el = document.getElementById('tipoSala');
  if (!el) return;

  // Avoid duplicate event bindings
  el.removeEventListener('change', handleTipoSalaChange);
  el.addEventListener('change', handleTipoSalaChange);
}
