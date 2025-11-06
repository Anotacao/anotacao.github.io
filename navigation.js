// ===============================
// 🔹 SECTION NAVIGATION HANDLING
// ===============================

/**
 * Activates a specific section based on the clicked sidebar button.
 * @param {HTMLElement} btn - The button element that was clicked.
 * @param {string} key - The key that identifies the target section.
 */
function activate(btn, key) {
  // Remove the 'active' class from all sidebar buttons
  document.querySelectorAll('.sidebar .buttons button').forEach(b => b.classList.remove('active'));

  // Highlight the selected button
  btn.classList.add('active');

  // Display the corresponding section content (fallback message if not found)
  document.getElementById('section-output').innerHTML = sections[key] || '<p>Seção não encontrada.</p>';

  // Update the current section index
  currentIndex = sectionKeys.indexOf(key);

  // Reattach event listeners for detecting field changes
  attachChangeMarkers();

  // Load saved data for the current section (if any)
  loadSectionData();

  // Regenerate the clinical note preview
  GerarAnotacao();
}

/**
 * Activates a section by its index instead of key.
 * @param {number} idx - The index of the section in `sectionKeys`.
 */
function activateByIndex(idx) {
  const key = sectionKeys[idx];
  const btn = document.querySelectorAll('.sidebar .buttons button')[idx];
  activate(btn, key);
}


// ===============================
// 🔹 SCROLL (WHEEL) NAVIGATION
// ===============================

let wheelTimeout;

/**
 * Enables navigation between sections using the mouse wheel.
 * Scrolling down -> next section
 * Scrolling up -> previous section
 */
window.addEventListener('wheel', e => {
  e.preventDefault(); // Prevent default page scroll

  // Prevent rapid triggering (debounce effect)
  if (wheelTimeout) return;

  // Move forward or backward depending on scroll direction
  if (e.deltaY > 0)
    currentIndex = (currentIndex + 1) % sectionKeys.length; // Next
  else
    currentIndex = (currentIndex - 1 + sectionKeys.length) % sectionKeys.length; // Previous

  // Activate the new section
  activateByIndex(currentIndex);

  // Delay next scroll activation for smoother experience
  wheelTimeout = setTimeout(() => wheelTimeout = null, 220);

}, { passive: false });
