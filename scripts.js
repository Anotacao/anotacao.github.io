// ======================================================
// 🔹 USER INTERFACE HANDLERS
// ======================================================

/**
 * Marks a field as changed and adds a clear (✕) icon dynamically.
 * If the field is part of an "acesso-group" checkbox and is unchecked,
 * it clears all associated inputs and triggers change events.
 */
function markFieldChanged(e) {
  const f = e.target;

  // --- Handle unchecking of access group checkboxes ---
  if (f.matches('.acesso-group input[type="checkbox"]') && !f.checked) {
    const wasChecked = formData[f.id];
    if (wasChecked) {
      f.closest('.acesso-group')
        .querySelectorAll('select, input[type="text"], textarea')
        .forEach(x => {
          x.value = '';
          x.dispatchEvent(new Event('change'));
        });
    }
    return;
  }

  // --- Handle generic field modification ---
  const container = f.parentNode;
  if (getComputedStyle(container).position === 'static') {
    container.style.position = 'relative';
  }

  // Remove any existing clear icon
  const prevIcon = container.querySelector('.clear-icon');
  if (prevIcon) prevIcon.remove();

  // Do not show icon if field is empty or unchanged
  if (!f.value || (initialValues[f.id] !== undefined && initialValues[f.id] === f.value)) return;

  // Create a new clear icon (✕)
  const icon = document.createElement('span');
  icon.textContent = '✕';
  icon.className = 'clear-icon';
  icon.title = 'Limpar campo';

  // Clicking the icon clears the field and triggers a change event
  icon.onclick = () => {
    f.value = '';
    icon.remove();
    f.dispatchEvent(new Event('change'));
  };

  // Append icon to field container
  container.appendChild(icon);
}



// ======================================================
// 🔹 PAGE INITIALIZATION
// ======================================================

/**
 * When the window loads, automatically activates
 * the sidebar button marked as active by default.
 */
window.onload = () => {
  const btnActive = document.querySelector('.sidebar .buttons button.active');
  if (btnActive) btnActive.click();
};



// ======================================================
// 🔹 GLOBAL EVENT LISTENERS
// ======================================================

// Regenerate annotation whenever user changes or types in any field
document.addEventListener("input", GerarAnotacao);
document.addEventListener("change", GerarAnotacao);
document.addEventListener("DOMContentLoaded", GerarAnotacao);


// ======================================================
// 🔹 COPY BUTTON AND MIDDLE-CLICK SHORTCUT
// ======================================================

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.querySelector('.copy-button');
  const noteArea = document.getElementById('note-output');
  if (!copyBtn || !noteArea) return;

  // Copy annotation when clicking the button
  copyBtn.addEventListener('click', copyAnnotation);

  // Middle-click (mouse button 1) on note area also copies
  noteArea.addEventListener('mousedown', e => {
    if (e.button === 1) {
      e.preventDefault();
      copyAnnotation();
    }
  });
});



// ======================================================
// 🔹 CONSCIENCE RESTORE INITIALIZATION
// ======================================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initConscienciaFix);
} else {
  initConscienciaFix();
}

// Expose restoration function globally for debugging or manual use
window.forceRestoreConsciencia = forceRestoreConsciencia;
