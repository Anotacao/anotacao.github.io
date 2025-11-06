/**
 * Generates a formatted clinical text for all active venous accesses.
 * It collects form values, checks which access checkboxes are selected,
 * and returns a formatted summary of each.
 */
function gerarTextoAcessos() {

  /**
   * Helper function to safely get the value of a form element by ID.
   * - For checkboxes, returns true/false.
   * - For text inputs, returns the value.
   * - Falls back to formData (if available).
   */
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el
      ? (el.type === 'checkbox' ? el.checked : el.value)
      : (formData[id] || "");
  };

  /** Formats date to Brazilian locale (DD/MM/YYYY). */
  const formatDate = (date) => date ? new Date(date).toLocaleDateString('pt-BR') : '';

  /** 
   * All possible venous access configurations. 
   * Each object represents one type of access and its related fields.
   */
  const acessos = [
    {
      checkbox: "avpMsdCheckbox",
      nome: "ACESSO VENOSO PERIFÉRICO EM MEMBRO SUPERIOR DIREITO",
      calibre: "calibreMsd",
      data: "dataMsd",
      medicacao: "medicacaoMsd",
      curativo: "curativoMsd",
      calibrePrefix: "ABOCATH"
    },
    {
      checkbox: "avpMseCheckbox",
      nome: "ACESSO VENOSO PERIFÉRICO EM MEMBRO SUPERIOR ESQUERDO",
      calibre: "calibreMse",
      data: "dataMse",
      medicacao: "medicacaoMse",
      curativo: "curativoMse",
      calibrePrefix: "ABOCATH"
    },
    {
      checkbox: "cvcCheckbox",
      nome: "CATETER VENOSO CENTRAL",
      local: "localInsercaocvc",
      data: "datacvc",
      medicacao: "medicacaocvc",
      curativo: "curativocvc"
    },
    {
      checkbox: "piccCheckbox",
      nome: "PICC",
      local: "localInsercaoPicc",
      data: "dataPicc",
      medicacao: "medicacaoPicc",
      curativo: "curativoPicc"
    },
    {
      checkbox: "portCheckbox",
      nome: "PORTOCATH",
      local: "localInsercaoPort",
      data: "dataPort",
      medicacao: "medicacaoPort",
      curativo: "curativoPort"
    },
    {
      checkbox: "permicathCheckbox",
      nome: "PERMICATH",
      local: "localInsercaoPermi",
      data: "dataPermi",
      medicacao: "medicacaoPermi",
      curativo: "curativoPermi"
    }
  ];

  /**
   * Process all access types:
   * - Only include those whose checkbox is checked.
   * - Build a descriptive string for each.
   */
  return acessos
    .filter(acesso => getValue(acesso.checkbox))
    .map(acesso => {
      let texto = acesso.nome;

      // Add calibre information (for peripheral accesses)
      if (acesso.calibre) {
        const calibre = getValue(acesso.calibre);
        if (calibre && calibre !== "Calibre") {
          texto += ` ${acesso.calibrePrefix} ${calibre}`;
        }
      }

      // Add insertion site (for CVC, PICC, PORT, etc.)
      if (acesso.local) {
        const local = getValue(acesso.local);
        if (local && local !== "Local de inserção") {
          texto += ` EM ${local.toUpperCase()}`;
        }
      }

      // Add insertion date
      const data = getValue(acesso.data);
      if (data) texto += ` DATADO ${formatDate(data)}`;

      // Add dressing (curativo) description
      const curativo = getValue(acesso.curativo);
      if (curativo)
        texto += ". CURATIVO LIMPO E SECO SEM SINAIS FLOGÍSTICOS NO SÍTIO DA INSERÇÃO";

      // Add medication information
      const medicacao = getValue(acesso.medicacao);
      if (medicacao) texto += `. ${medicacao.toUpperCase()}`;

      return texto;
    })
    .join("\n");
}
