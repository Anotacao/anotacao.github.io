
  // ——————————————————————————————
  // Sección DIETA
  // ——————————————————————————————
function gerarTextoDieta() {
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : (formData[id] || "");
  };

  const dietaOral = getValue("dietaOral");
  const dietaSonda = getValue("dietaSonda");
  const mlSonda = getValue("mlSonda");

  const componentes = [];

  if (dietaOral && dietaOral !== "Selecione") {
    switch (dietaOral) {
      case "VO Liberada":
        componentes.push("DIETA POR VIA ORAL LIBERADA");
        break;
      case "ABVO":
        componentes.push("ACEITANDO BEM VIA ORAL");
        break;
      case "COM POUCA ACEITAÇÃO":
        componentes.push("POUCA ACEITAÇÃO DA DIETA");
        break;
      case "NPO":
        componentes.push("EM NPO");
        break;
      case "NÁUSEAS/VÔMITOS":
        componentes.push("APRESENTANDO NÁUSEAS E VÔMITOS");
        break;
      default:
        componentes.push(`DIETA POR VIA ORAL ${dietaOral.toUpperCase()}`);
    }
  }

  if (dietaSonda && dietaSonda !== "Selecione") {
    let texto = `RECEBENDO DIETA POR ${dietaSonda.toUpperCase()}`;
    if (mlSonda) {
      texto += ` A ${mlSonda} ML/H`;
    }
    componentes.push(texto);
  }

  return componentes.length > 0 ? componentes.join(" . ") : "";
}


// Habilitar mlh
function habilitarInputML(valor) {
  const input = document.getElementById('mlSonda');
  const opcoesValidas = ["Gastrostomia", "Sonda nasogástrica", "Sonda nasoenteral"];
  input.disabled = !opcoesValidas.includes(valor);
  if (input.disabled) input.value = '';
}

function toggleFields(checkboxId, fieldIds) {
  const checkbox = document.getElementById(checkboxId);
  const checked = checkbox.checked;
  
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.disabled = !checked;
      if (!checked && formData[checkboxId] === true) {
        el.value = '';
      }
    }
  });
}
