// ——————————————————————————————
// Global form data and state management
// ——————————————————————————————

/**
 * Stores the current values of all form fields.
 * Used to persist user input across sections.
 */
const formData = {};

/**
 * Stores the initial values of each form field.
 * Used to detect changes and restore defaults if needed.
 */
const initialValues = {};

/**
 * Constant: selector for all "Nível de Consciência" checkboxes.
 */
const CONSCIENCIA_SELECTOR = 'input[name="nivelConsciencia"]';

// ——————————————————————————————
// State saving and loading
// ——————————————————————————————

/**
 * Saves the current field state when any input changes.
 * Handles both single fields and grouped checkboxes (like "nivelConsciencia").
 */
function saveFieldState(event) {
  const el = event.target;
  if (!el.id && !el.name) return; // ignore elements without identifier

  // Special case: group of checkboxes for "nivel de consciência"
  if (el.name === 'nivelConsciencia') {
    const checkboxesMarcados = Array.from(document.querySelectorAll(CONSCIENCIA_SELECTOR + ':checked'));
    const valoresMarcados = checkboxesMarcados.map(cb => cb.value);
    formData['nivelConsciencia'] = valoresMarcados;
    return;
  }

  // Default behavior for all other inputs
  if (el.id) {
    formData[el.id] = (el.type === 'checkbox') ? el.checked : el.value;
  }
}

/**
 * Saves the initial state of all inputs within .form-row containers.
 * This helps to detect when the user has modified any field later.
 */
function saveInitialContent() {
  document
    .querySelectorAll(".form-row input[id], .form-row select[id], .form-row textarea[id]")
    .forEach(el => {
      if (el.id && !initialValues[el.id]) {
        initialValues[el.id] = el.type === "checkbox" ? el.checked : el.value;
      }
    });
}

/**
 * Loads stored data from `formData` back into the form fields.
 * Used when navigating between sections or restoring previous state.
 */
function loadSectionData() {
  // Delay ensures all DOM elements are ready before populating
  setTimeout(saveInitialContent, 50);

  for (const id in formData) {
    const el = document.getElementById(id);
    if (!el) continue;

    if (el.type === "checkbox") {
      el.checked = formData[id];
    } else {
      el.value = formData[id];
    }

    // Trigger change event to update any dependent logic
    el.dispatchEvent(new Event("change"));
  }
}

// ——————————————————————————————
// Event and listener attachment
// ——————————————————————————————

/**
 * Attaches listeners to save field state on every change.
 * Includes general inputs, consciousness checkboxes, and venous access checkboxes.
 */
function attachStateSaver() {
  const inputs = Array.from(document.querySelectorAll('.form-row input[id], .form-row select[id], .form-row textarea[id]'));
  const conscienciaCheckboxes = Array.from(document.querySelectorAll(CONSCIENCIA_SELECTOR));
  const acessoCheckboxes = Array.from(document.querySelectorAll('.acesso-group input[type="checkbox"][id]'));

  // Combine all relevant elements without duplicates
  const allElements = [...new Set([...inputs, ...conscienciaCheckboxes, ...acessoCheckboxes])];

  // Ensure old listeners are removed to prevent duplicates
  allElements.forEach(el => {
    el.removeEventListener('change', saveFieldState);
    el.addEventListener('change', saveFieldState);
  });
}

/**
 * Attaches change and input listeners for dynamic updates and annotations.
 * Calls both `markFieldChanged()` (visual feedback) and `GerarAnotacao()` (update logic).
 */
function attachChangeMarkers() {
  document.querySelectorAll('.form-row input, .form-row select, .form-row textarea').forEach(f => {
    f.removeEventListener('change', markFieldChanged);
    f.removeEventListener('input', GerarAnotacao);

    f.addEventListener('change', e => {
      markFieldChanged(e);
      GerarAnotacao();
    });

    f.addEventListener('input', GerarAnotacao);
  });

  // Attach complementary listeners
  attachStateSaver();
  attachSalaListener();
}
