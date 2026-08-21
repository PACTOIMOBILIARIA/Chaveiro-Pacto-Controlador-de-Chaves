(function () {
  const STATUS = {
    VISIT: "Em visita",
    OUT: "Retirado",
    RETURNED: "Devolvido",
    SCHEDULED: "Agendado",
    DELIVERED: "Entregue",
  };
  const STATUS_OPTIONS = [
    STATUS.VISIT,
    STATUS.OUT,
    STATUS.SCHEDULED,
    STATUS.RETURNED,
    STATUS.DELIVERED,
  ];
  const ACTIVE_OUT_FILTER = "Em visita / Retiradas";
  const LATE_AFTER_MS = 90 * 60 * 1000;
  const RETURNED_RETENTION_MS = 24 * 60 * 60 * 1000;
  const RETURNED_CLEANUP_INTERVAL_MS = 10 * 60 * 1000;
  const DEFAULT_TEAM_MEMBERS = ["Jackson", "Caio", "Kim", "Cleiton", "Kaue", "Matheus", "Outro"];
  const SHEETS = ["Controle", "APARTAMENTOS", "CASASeSOBRADOS", "SALASeBARRACOES", "CHAVEIRO"];
  const PROPERTY_HEADERS = ["PLACA", "VALOR", "BAIRRO", "REFERÊNCIA", "CHAVEIRO", "ENDEREÇO", "PROPRIETÁRIO", "TAXAS"];
  const PROPERTY_KEYS = ["placa", "valor", "bairro", "referencia", "chaveiro", "endereco", "proprietario", "taxas"];
  const PROPERTY_TYPES = {
    APARTAMENTO: { label: "Apartamento", category: "APARTAMENTO", drawers: ["3", "4"] },
    CASA: { label: "Casa / Sobrado", category: "CASA", drawers: ["5", "6"] },
    SALA: { label: "Sala comercial", category: "SALA COMERCIAL", drawers: ["7", "8"] },
  };
  const SEED_VERSION = window.CHAVEIRO_SEED?.version || "built-in";
  const propertyCatalog = window.CHAVEIRO_SEED?.propertyCatalog || {
    APARTAMENTOS: [
      ["", "R$ 1.100,00", "JARDIM LA SALLE", "2157", "4A", "ANGELO GIACHINI, 341, AP 12", "ADHEMAR MONTEIRO", ""],
      ["", "R$ 1.250,00", "VILA PIONEIRA", "1621", "3I", "PINHAL, 181, AP 02", "ROMILDA GUILLAND", ""],
      ["", "R$ 1.300,00", "JARDIM COOPAGRO", "2517", "4A", "Joao Pedro Bordignon, 698, ap 04", "MIGUEL RECH", ""],
      ["", "R$ 1.490,00", "VILA INDUSTRIAL", "2317", "4C", "ALMIRANTE BARROSO, 3536, FLAT", "SHERMAN DOUGLAS COLASSO", ""],
      ["", "R$ 1.500,00", "JARDIM PANCERA", "1560", "3G", "PASTOR UWE GREGGERSEN, 831, AP 32, BLOCO 01", "DIRCE POLETTO MURARA", ""],
      ["", "R$ 1.550,00", "CENTRO", "2004", "3H", "BARAO DO RIO BRANCO, 1645, AP 21", "VM PARTICIPAÇÕES", ""],
    ],
    CASASeSOBRADOS: [
      ["", "R$ 1.300,00", "JARDIM PANORAMA II", "3114", "5E", "Aparecida Lopes Castilho, 527", "MICHELLE RAYANE ALVES", ""],
      ["", "R$ 1.300,00", "JARDIM PANORAMA", "1299", "5G", "TEREZA BARBIERI, 254", "LUIZ SCHIO", ""],
      ["", "R$ 1.450,00", "VILA PIONEIRA", "2524", "6G", "EMMA HUBNER, 996 - 6G", "MARIA APARECIDA FERREIRA", ""],
      ["", "R$ 1.500,00", "SÃO FRANCISCO", "1097", "6E", "Josefina Reffatti, 8716 - REF 1097 - 6E", "JOAO MENIN", ""],
      ["", "R$ 1.600,00", "JARDIM COOPAGRO", "1238", "6C", "Padre Lino Beal, 694 (Frente)", "ADENIR PEDRO BORTOLOTTO", ""],
      ["", "R$ 1.800,00", "JARDIM EUROPA", "2973", "5H", "LAURO ECKSTEIN, 70", "KEILA APARECIDA RODRIGUES DA SILVA", ""],
    ],
    SALASeBARRACOES: [
      ["", "R$ 700,00", "CENTRO", "551", "7E", "PIRATINI, 1158", "LEUCIR MERLO", ""],
      ["", "R$ 800,00", "CENTRO", "2177", "S/C", "TIRADENTES, 1145", "SOLANGE ADAMES", ""],
      ["", "R$ 830,00", "VILA OPERARIA", "2911", "7A", "ALEMANHA, 199", "", ""],
      ["PVC", "R$ 1.000,00", "JARDIM PORTO ALEGRE", "2673", "S/C", "Nossa Senhora de Fatima 184, Sala mezanino", "ALISSON HAROLDO COSTA", ""],
      ["", "R$ 1.050,00", "CENTRO", "481", "7G", "GUARANI, 1393, SALA 403", "JONATHAN LEVI COVATI", ""],
      ["", "R$ 1.200,00", "CENTRO", "1971", "8A", "LARGO SAO VICENTE DE PAULO, 1333, SALA 86", "MARIO ANTONIO ZANETTI", ""],
    ],
  };
  const keyMapRows = window.CHAVEIRO_SEED?.keyMapRows || [
    {
      category: "CONDOMÍNIOS",
      drawer: "1",
      slots: {
        A: ["ALMIRANTE BARROSO, 2258 (WALMIR GRANDE)", "GUARANI, 2210 (GRADISKI)"],
        B: ["MARIPA ESQ C BARAO DO RIO BRANCO", "SARANDI, 344 (AQUAFIBRAS)"],
        C: ["SARANDI, 684 (DLF ED PATRICIA)", "ANGELO GIACHINI, 341 (MONTEIRO)"],
        D: ["PARIGOT DE SOUZA, 4253 COND", "LEONIR GIARETTA, 626 (LOCATELLI)"],
        E: ["AUGUSTO FORMIGHIERI, 453 (ALUDEX)", "HENRIQUE POSSAN"],
        F: ["VICTOR HUGO, 403 PORTAO", "DANIEL NARDI, 86"],
        G: ["SANTOS DUMONT, 2060, PORTAO SERVIÇO", "BEIJA FLOR, 45, BLOCO A-B (DIELGA)"],
        H: ["XV DE NOVEMBRO, 692 (MARCIA STOFFEL)", "MARIA JOSE NOGUEIRA, 180"],
        I: ["CRISSIUMAL, 3080, SOBRADOS DELFINO"],
      },
    },
    {
      category: "RESERVADOS",
      drawer: "2",
      slots: { D: ["GARIBALDI, 90, JARDIM PAULISTA"] },
    },
    {
      category: "APARTAMENTO",
      drawer: "3",
      slots: {
        A: ["SAO FRANCISCO FALSO, 31, JARDIM PAULISTA"],
        B: ["TREZE DE ABRIL, 1127, AP 201"],
        C: ["Romeu Alfredo Markus 1862, ap 608, Bloco 01"],
        D: ["Nossa Senhora da Luz 212, ap 09, Jardim Santa Maria - REF 3064"],
        E: ["PEDRO ALVARES CABRAL, 2330, AP 108"],
        F: ["Santo Campagnolo, 2178, AP 32, VILA INDUSTRIAL"],
        G: ["PASTOR UWE GREGGERSEN, 831, AP 32, BLOCO 01"],
        H: ["BARAO DO RIO BRANCO, 1645, AP 21"],
        I: ["PINHAL, 181, AP 02, VILA PIONEIRA"],
      },
    },
    {
      category: "",
      drawer: "4",
      slots: {
        A: ["ANGELO GIACHINI, 341, AP 12", "Joao Pedro Bordignon, 698, ap. 04"],
        B: ["LEONIR GIARETTA, 626, AP 04"],
        C: ["ALMIRANTE BARROSO, 3536, VILA INDUSTRIAL"],
        D: ["SANTOS DUMONT, 3884, AP 203"],
        E: ["RUA DA LIBERDADE, 1684, AP 1303", "DA LIBERDADE, 1684, LIVING, AP 1102"],
        F: ["LEDOINO JOSE BIAVATTI, 1816, AP 204"],
        G: ["Washington Luiz 308, ap 404, Jd. Pancera - REF 3053"],
        I: ["São Paulo 55, ap 01, jardim Porto Alegre"],
      },
    },
    {
      category: "CASA",
      drawer: "5",
      slots: {
        A: ["GENERAL ALCIDES ETCHEGOYEN, 745, JARDIM LA SALLE"],
        B: ["EPITACIO, 170, CENTRO"],
        C: ["SANTO ANGELO, 568"],
        D: ["VINICIUS DE MORAES, 632, JARDIM PANCERA"],
        E: ["Aparecida Lopes Castilho, 527, Panorama ii"],
        G: ["TEREZA BARBIERI, 254"],
        H: ["LAURO ECKSTEIN, 70, JARDIM EUROPA"],
        I: ["ANTONIO GAFFURI, 577, JARDIM ANAPOLIS"],
      },
    },
    {
      category: "",
      drawer: "6",
      slots: {
        A: ["Coroa do Norte, 440"],
        B: ["Bom Pastor, 1412, Jd Pancera - REF 3057"],
        C: ["Padre Lino Beal, 694 (Frente)"],
        D: ["RUA CUBA, 141"],
        E: ["Josefina Reffatti, 8716 - REF 1097"],
        G: ["BOM PASTOR, 1241"],
        I: ["Arduino Eugenio Donin, 478"],
      },
    },
    {
      category: "SALA COMERCIAL",
      drawer: "7",
      slots: {
        A: ["Alemanha 199, Esq com rua França, Jd Bandeirantes", "LARGO SAO VICENTE DE PAULO, 1401"],
        B: ["AVENIDA PARIGOT DE SOUZA, N° 1022, SALA 03", "PIRATINI, 1983, CHAVE CADEADO"],
        C: ["Sarandi 1129, sala 2, centro", "TIRADENTES, 1002, SALA TÉRREA"],
        D: ["RAIMUNDO LEONARDI, 1676, SALA 03"],
        E: ["PIRATINI, 1158"],
        F: ["PINHAL, 181"],
        G: ["GUARANI, 1393, SALA 403, CENTRO"],
        H: ["PATO BRANCO, 21, JARDIM BRESSAN"],
        I: ["RAIMUNDO LEONARDI, 1605, SALA 607, CENTRO"],
      },
    },
    {
      category: "",
      drawer: "8",
      slots: {
        A: ["LARGO SAO VICENTE DE PAULO, 1333, SALA 86"],
        B: ["BENTO MUNHOZ DA ROCHA NETO, 3026"],
        C: ["MARIPA, 5321, SALA 02"],
        D: ["Bento Munhoz da Rocha Neto, 2640, SALA 04 E 06, LA SALLE"],
        G: ["Joao Pedro Bordigon, 698, Jd. Coopagro"],
        H: ["Maripa 5058 esq. com Almirante Barroso 1775, Centro"],
        I: ["SANTO CAMPAGNOLO, 1216, SALA 102, BLOCO A, VILA INDUSTRIAL"],
      },
    },
    { category: "VENDA", drawer: "9", slots: {} },
  ];

  const demoRows = [
    {
      id: "demo-1",
      broker: "Jackson",
      property_address: "BARAO DO RIO BRANCO, 1645, AP 21",
      status: STATUS.RETURNED,
      customer_name: "DIANA ANGELA",
      operation_date: today(),
      operation_time: "10:13",
      phone: "45 9924-8379",
      document_note: "",
      interested_address: "",
      returned_at: new Date().toISOString(),
      created_at: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    },
    {
      id: "demo-2",
      broker: "Caio",
      property_address: "LEDOINO JOSE BIAVATTI, 1816, AP 204",
      status: STATUS.VISIT,
      customer_name: "MICHELLE MARTINS",
      operation_date: today(),
      operation_time: oneHourAgo(),
      phone: "33 0759728413",
      document_note: "RG",
      interested_address: "",
      created_at: new Date(Date.now() - 80 * 60 * 1000).toISOString(),
    },
    {
      id: "demo-3",
      broker: "Matheus",
      property_address: "BOM PASTOR, 1241",
      status: STATUS.OUT,
      customer_name: "lucimar",
      operation_date: today(),
      operation_time: "09:05",
      phone: "",
      document_note: "Antiga inquilina",
      interested_address: "",
      returned_at: null,
      created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const state = {
    rows: [],
    catalog: loadDemoCatalog(),
    keyMap: groupKeyLocations(loadDemoKeyLocations()),
    keyLocations: loadDemoKeyLocations(),
    teamMembers: loadDemoTeamMembers(),
    teamManagerOpen: false,
    teamEditingId: null,
    teamError: "",
    editor: null,
    selectedKeyId: null,
    activeSheet: "Controle",
    search: "",
    status: "Todas",
    connected: false,
    loading: true,
    error: "",
    client: null,
    channel: null,
  };

  const config = window.CHAVEIRO_CONFIG || {};
  const hasSupabase = Boolean(config.SUPABASE_URL && config.SUPABASE_ANON_KEY);
  const app = document.getElementById("app");

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function oneHourAgo() {
    const date = new Date(Date.now() - 80 * 60 * 1000);
    return date.toTimeString().slice(0, 5);
  }

  function currentTime() {
    return new Date().toTimeString().slice(0, 5);
  }

  function formatDate(dateValue) {
    if (!dateValue) return "-";
    const [year, month, day] = dateValue.split("-");
    return `${day}/${month}/${year}`;
  }

  function operationDate(row) {
    return new Date(`${row.operation_date}T${row.operation_time || "00:00"}:00`);
  }

  function isLate(row) {
    if (row.status !== STATUS.VISIT && row.status !== STATUS.OUT) return false;
    return Date.now() - operationDate(row).getTime() > LATE_AFTER_MS;
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function filteredRows() {
    const term = normalize(state.search);
    return state.rows
      .filter((row) => {
        if (state.status === "Todas") return true;
        if (state.status === ACTIVE_OUT_FILTER) {
          return row.status === STATUS.VISIT || row.status === STATUS.OUT;
        }
        return row.status === state.status;
      })
      .filter((row) => {
        if (!term) return true;
        return [row.property_address, row.customer_name, row.broker].some((field) =>
          normalize(field).includes(term)
        );
      })
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  function propertyAddressOptions() {
    const uniqueAddresses = new Map();
    Object.values(state.catalog)
      .flat()
      .forEach((property) => {
        const address = String(property.endereco || "").trim();
        if (address && !uniqueAddresses.has(normalize(address))) {
          uniqueAddresses.set(normalize(address), address);
        }
      });

    return [...uniqueAddresses.values()].sort((first, second) =>
      first.localeCompare(second, "pt-BR", { sensitivity: "base" })
    );
  }

  function stats() {
    return {
      total: state.rows.length,
      activeOut: state.rows.filter(
        (row) => row.status === STATUS.VISIT || row.status === STATUS.OUT
      ).length,
      scheduled: state.rows.filter((row) => row.status === STATUS.SCHEDULED).length,
      late: state.rows.filter(isLate).length,
      returned: state.rows.filter((row) => row.status === STATUS.RETURNED).length,
      delivered: state.rows.filter((row) => row.status === STATUS.DELIVERED).length,
    };
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function render() {
    app.innerHTML = `
      <header class="topbar">
        <div class="brand-lockup">
          <img class="brand-logo" src="./assets/logo-24-anos-transparente.png?v=4" alt="Logo Imobiliaria Pacto 24 anos" />
          <div class="brand-copy">
            <p class="eyebrow">Imobiliaria Pacto</p>
            <h1>Chaveiro Pacto</h1>
            <p class="subtitle">Controle de retirada e devolucao de chaves em tempo real.</p>
          </div>
        </div>
        ${
          state.connected
            ? `<div class="connection online"><span></span>Atualizacao em tempo real</div>`
            : ""
        }
        <p class="header-credit">Feito por Matheus Mendes e Jackson Henrique</p>
      </header>

      <div class="page-layout">
        <aside class="side-navigation">
          <p class="side-navigation-label">Navegacao</p>
          <nav class="sheet-tabs" aria-label="Abas da planilha">
            ${SHEETS.map(sheetTab).join("")}
          </nav>
        </aside>
        <main class="shell">
          ${state.activeSheet === "Controle" ? renderControle() : renderReferenceSheet()}
        </main>
      </div>
      ${renderTeamDialog()}
    `;

    bindEvents();
  }

  function sheetTab(sheet) {
    const active = state.activeSheet === sheet ? "active" : "";
    return `<button type="button" class="${active}" data-sheet="${sheet}">${sheet}<span aria-hidden="true">▾</span></button>`;
  }

  function renderControle() {
    const rows = filteredRows();
    const totals = stats();
    return `
        <section class="metrics" aria-label="Resumo das chaves">
          ${metric("Total", totals.total)}
          ${metric("Em visita / Retiradas", totals.activeOut)}
          ${metric("Agendadas", totals.scheduled)}
          ${metric("Atrasadas", totals.late, totals.late > 0 ? "danger" : "")}
          ${metric("Devolvidas", totals.returned)}
        </section>

        <section class="workspace">
          <section class="form-panel quick-action-panel">
            <div class="section-title">
              <div>
                <p class="eyebrow">Acao rapida</p>
                <h2>Registrar retirada</h2>
              </div>
              <button
                class="secondary-button team-manage-button"
                type="button"
                data-manage-team
                title="Gerenciar corretores e atendentes"
              >Equipe</button>
            </div>
            <form id="movement-form" class="movement-form">
              <label>
                Corretor / Atendente
                <select name="broker" required>
                  <option value="">Selecione</option>
                  ${state.teamMembers
                    .map((member) => `<option value="${escapeHtml(member.name)}">${escapeHtml(member.name)}</option>`)
                    .join("")}
                </select>
              </label>
              <label class="multi-address-field">
                Endereco(s) do imovel
                <span class="address-entry-row">
                  <input
                    name="property_address"
                    list="property-address-options"
                    autocomplete="off"
                    placeholder="Digite ou selecione um endereco"
                  />
                  <button
                    class="secondary-button add-address-button"
                    type="button"
                    data-add-movement-address
                    title="Adicionar mais um imovel a esta retirada"
                  >+ Adicionar</button>
                </span>
                <datalist id="property-address-options">
                  ${propertyAddressOptions()
                    .map((address) => `<option value="${escapeHtml(address)}"></option>`)
                    .join("")}
                </datalist>
                <span class="selected-addresses" id="selected-movement-addresses" aria-live="polite"></span>
              </label>
              <label>
                Status
                <select name="status" required>
                  ${STATUS_OPTIONS.map((status) => `<option>${status}</option>`).join("")}
                </select>
              </label>
              <label>
                Cliente / Interessado / Vistoriador
                <input name="customer_name" required placeholder="Nome completo" />
              </label>
              <label>
                Telefone
                <input name="phone" inputmode="tel" placeholder="(00) 00000-0000" />
              </label>
              <label>
                Documento / Observacao
                <textarea name="document_note" rows="1" placeholder="CNH, RG, vai deixar no posto..."></textarea>
              </label>
              <button class="primary-button" type="submit">+ Registrar Retirada</button>
              ${state.error ? `<p class="error">${escapeHtml(state.error)}</p>` : ""}
            </form>
          </section>

          <section class="list-panel">
            <div class="list-header">
              <div>
                <p class="eyebrow">Painel principal</p>
                <h2>Movimentacoes de chaves</h2>
              </div>
              <div class="filters">
                <input id="search" type="search" value="${escapeHtml(
                  state.search
                )}" placeholder="Buscar endereco, cliente ou corretor" />
                <div class="segmented" role="tablist" aria-label="Filtro por status">
                  ${filterButton("Todas")}
                  ${filterButton(ACTIVE_OUT_FILTER)}
                  ${filterButton(STATUS.SCHEDULED, "Agendadas")}
                  ${filterButton(STATUS.RETURNED, "Devolvidas")}
                </div>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Imóvel</th>
                    <th>Responsável</th>
                    <th>Cliente</th>
                    <th>Data / Hora</th>
                    <th>Contato</th>
                    <th>Obs.</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  ${
                    rows.length
                      ? rows.map(rowTemplate).join("")
                      : `<tr><td class="empty" colspan="8">Nenhuma chave encontrada.</td></tr>`
                  }
                </tbody>
              </table>
            </div>
            <div class="cards-list">
              ${
                rows.length
                  ? rows.map(cardTemplate).join("")
                  : `<div class="empty-card">Nenhuma chave encontrada.</div>`
              }
            </div>
          </section>
        </section>
    `;
  }

  function renderReferenceSheet() {
    if (state.activeSheet === "CHAVEIRO") return renderKeyMap();
    return renderPropertySheet(state.activeSheet);
  }

  function renderPropertySheet(sheet) {
    const rows = state.catalog[sheet] || [];
    return `
      <section class="reference-panel">
        <div class="list-header">
          <div>
            <p class="eyebrow">Cadastro da planilha</p>
            <h2>${escapeHtml(sheet)}</h2>
          </div>
          <input id="catalog-search" type="search" value="${escapeHtml(
            state.search
          )}" placeholder="Buscar por bairro, referencia, chaveiro ou endereco" />
          <button class="primary-button compact" type="button" data-add-catalog="${sheet}">+ Adicionar item</button>
        </div>
        ${state.editor?.type === "catalog" && state.editor.sheet === sheet ? renderCatalogForm(sheet) : ""}
        ${state.error ? `<p class="panel-message">${escapeHtml(state.error)}</p>` : ""}
        <div class="table-wrap always">
          <table class="catalog-table">
            <thead>
              <tr>${PROPERTY_HEADERS.map((header) => `<th>${header}</th>`).join("")}<th>ACAO</th></tr>
            </thead>
            <tbody>
              ${filterCatalog(rows).map(catalogRow).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function filterCatalog(rows) {
    const term = normalize(state.search);
    if (!term) return rows;
    return rows.filter((row) => PROPERTY_KEYS.some((key) => normalize(row[key]).includes(term)));
  }

  function catalogRow(row) {
    return `
      <tr>
        ${PROPERTY_KEYS.map((key) => `<td>${escapeHtml(row[key] || "-")}</td>`).join("")}
        <td class="row-actions">
          <button class="edit-button" type="button" data-edit-catalog="${row.id}">Editar</button>
          <button class="delete-button" type="button" data-delete-catalog="${row.id}">Excluir</button>
        </td>
      </tr>
    `;
  }

  function renderCatalogForm(sheet) {
    const item = state.editor.record || {};
    const selectedType = item.tipo_imovel || defaultPropertyType(sheet);
    return `
      <form class="inline-editor" id="catalog-form">
        <div class="editor-grid type-editor-grid">
          <label>
            Tipo de imóvel
            <select name="tipo_imovel" required>
              ${Object.entries(PROPERTY_TYPES)
                .map(
                  ([value, option]) =>
                    `<option value="${value}" ${selectedType === value ? "selected" : ""}>${option.label}</option>`
                )
                .join("")}
            </select>
          </label>
        </div>
        <div class="editor-grid">
          ${PROPERTY_KEYS.map((key, index) => {
            const required = key === "endereco" ? "required" : "";
            const hint =
              key === "chaveiro"
                ? `<small>Manual opcional. Se deixar vazio, o sistema escolhe automaticamente.</small>`
                : "";
            const placeholder = key === "chaveiro" ? `placeholder="Ex: 5A"` : "";
            return `
              <label>
                ${PROPERTY_HEADERS[index]}
                <input name="${key}" value="${escapeHtml(item[key] || "")}" ${required} ${placeholder} />
                ${hint}
              </label>
            `;
          }).join("")}
        </div>
        <div class="editor-actions">
          <button class="primary-button compact" type="submit">Salvar</button>
          <button class="secondary-button" type="button" data-cancel-editor>Cancelar</button>
        </div>
      </form>
    `;
  }

  function renderKeyMap() {
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
    const term = normalize(state.search);
    const rows = state.keyMap.filter((row) => {
      if (!term) return true;
      const slotItems = Object.values(row.slots).flatMap((slot) => slot.items || []);
      return [row.category, row.drawer, ...slotItems].some((value) =>
        normalize(value).includes(term)
      );
    });

    return `
      <section class="reference-panel">
        <div class="list-header">
          <div>
            <p class="eyebrow">Mapa fisico</p>
            <h2>CHAVEIRO</h2>
          </div>
          <input id="catalog-search" type="search" value="${escapeHtml(
            state.search
          )}" placeholder="Buscar endereco no chaveiro" />
          <button class="primary-button compact" type="button" data-add-key>+ Adicionar chave</button>
        </div>
        ${state.editor?.type === "key" ? renderKeyForm() : ""}
        <div class="table-wrap always">
          <table class="keymap-table">
            <thead>
              <tr>
                <th></th>
                <th></th>
                ${letters.map((letter) => `<th>${letter}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (row) => `
                  <tr>
                    <td><strong>${escapeHtml(row.category)}</strong></td>
                    <td class="drawer">${escapeHtml(row.drawer)}</td>
                    ${letters.map((letter) => keySlot(row.slots[letter], row.drawer, letter, row.category)).join("")}
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        ${renderKeyDialog()}
      </section>
    `;
  }

  function keySlot(slot, drawer, letter, category) {
    const code = `${drawer}${letter}`;
    if (!slot || !slot.items?.length) {
      return `
        <td class="blank-slot">
          <button class="key-code empty-code" type="button" data-add-key-slot="${drawer}|${letter}|${category || ""}">
            ${escapeHtml(code)}
          </button>
        </td>
      `;
    }
    return `
      <td>
        <button class="key-code" type="button" data-open-key="${slot.id}">
          ${escapeHtml(code)}
          <small>${slot.items.length}</small>
        </button>
      </td>
    `;
  }

  function renderKeyDialog() {
    if (!state.selectedKeyId) return "";
    const record = state.keyLocations.find((item) => item.id === state.selectedKeyId);
    if (!record) return "";
    const items = String(record.enderecos || "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    return `
      <div class="dialog-backdrop" role="presentation" data-close-dialog>
        <section class="key-dialog" role="dialog" aria-modal="true" aria-labelledby="key-dialog-title">
          <div class="dialog-head">
            <div>
              <p class="eyebrow">${escapeHtml(record.categoria || "Chaveiro")}</p>
              <h3 id="key-dialog-title">${escapeHtml(record.gaveta)}${escapeHtml(record.coluna)}</h3>
            </div>
            <button class="icon-button" type="button" data-close-dialog aria-label="Fechar">×</button>
          </div>
          <div class="dialog-body">
            <p class="dialog-meta">Quantidade: ${escapeHtml(record.quantidade || items.length || 1)}</p>
            ${
              items.length
                ? `<ul class="address-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
                : `<p class="empty-note">Nenhum endereco cadastrado nesta posicao.</p>`
            }
          </div>
          <div class="dialog-actions">
            <button class="edit-button" type="button" data-edit-key="${record.id}">Editar este chaveiro</button>
            <button class="delete-button" type="button" data-delete-key="${record.id}">Excluir chaveiro</button>
            <button class="secondary-button" type="button" data-close-dialog>Fechar</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderTeamDialog() {
    if (!state.teamManagerOpen) return "";
    const editingMember = state.teamMembers.find((member) => member.id === state.teamEditingId);
    return `
      <div class="dialog-backdrop" role="presentation" data-close-team>
        <section class="key-dialog team-dialog" role="dialog" aria-modal="true" aria-labelledby="team-dialog-title">
          <div class="dialog-head">
            <div>
              <p class="eyebrow">Configuracao</p>
              <h3 id="team-dialog-title">Corretores e atendentes</h3>
            </div>
            <button class="icon-button" type="button" data-close-team aria-label="Fechar">×</button>
          </div>
          <div class="dialog-body">
            <form class="team-form" id="team-form">
              <label>
                ${editingMember ? "Editar nome" : "Adicionar pessoa"}
                <input
                  id="team-name"
                  name="name"
                  value="${escapeHtml(editingMember?.name || "")}"
                  required
                  autocomplete="off"
                  placeholder="Nome do corretor ou atendente"
                />
              </label>
              <div class="team-form-actions">
                <button class="primary-button compact" type="submit">${editingMember ? "Salvar" : "Adicionar"}</button>
                ${
                  editingMember
                    ? `<button class="secondary-button" type="button" data-cancel-team-edit>Cancelar</button>`
                    : ""
                }
              </div>
            </form>
            ${state.teamError ? `<p class="team-error">${escapeHtml(state.teamError)}</p>` : ""}
            <div class="team-list-head">
              <strong>Equipe atual</strong>
              <span>${state.teamMembers.length}</span>
            </div>
            <ul class="team-list">
              ${state.teamMembers
                .map(
                  (member) => `
                    <li>
                      <span>${escapeHtml(member.name)}</span>
                      <div class="row-actions">
                        <button class="edit-button" type="button" data-edit-team="${member.id}">Editar</button>
                        <button class="delete-button" type="button" data-delete-team="${member.id}">Excluir</button>
                      </div>
                    </li>
                  `
                )
                .join("")}
            </ul>
          </div>
          <div class="dialog-actions">
            <button class="secondary-button" type="button" data-close-team>Fechar</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderKeyForm() {
    const item = state.editor.record || {};
    return `
      <form class="inline-editor" id="key-form">
        <div class="editor-grid key-editor-grid">
          <label>
            Categoria
            <input name="categoria" value="${escapeHtml(item.categoria || "")}" placeholder="APARTAMENTO, CASA..." />
          </label>
          <label>
            Gaveta
            <input name="gaveta" value="${escapeHtml(item.gaveta || "")}" required placeholder="3, 4, 5..." />
          </label>
          <label>
            Coluna
            <select name="coluna" required>
              ${["A", "B", "C", "D", "E", "F", "G", "H", "I"].map(
                (letter) => `<option ${item.coluna === letter ? "selected" : ""}>${letter}</option>`
              ).join("")}
            </select>
          </label>
          <label>
            Quantidade
            <input name="quantidade" type="number" min="1" value="${escapeHtml(item.quantidade || "1")}" required />
          </label>
        </div>
        <label>
          Enderecos
          <textarea name="enderecos" rows="4" required placeholder="Um endereco por linha">${escapeHtml(
            item.enderecos || ""
          )}</textarea>
        </label>
        <div class="editor-actions">
          <button class="primary-button compact" type="submit">Salvar</button>
          <button class="secondary-button" type="button" data-cancel-editor>Cancelar</button>
        </div>
      </form>
    `;
  }

  function metric(label, value, tone) {
    return `<article class="metric ${tone || ""}"><span>${label}</span><strong>${value}</strong></article>`;
  }

  function filterButton(value, label) {
    const active = state.status === value ? "active" : "";
    return `<button type="button" class="${active}" data-filter="${value}">${label || value}</button>`;
  }

  function statusClass(status) {
    if (status === STATUS.RETURNED) return "returned";
    if (status === STATUS.OUT) return "out";
    if (status === STATUS.SCHEDULED) return "scheduled";
    if (status === STATUS.DELIVERED) return "delivered";
    return "visit";
  }

  function rowTemplate(row) {
    const late = isLate(row);
    return `
      <tr class="${late ? "late-row" : ""}">
        <td>
          <span class="badge ${statusClass(row.status)}">${escapeHtml(row.status)}</span>
          ${late ? `<span class="late-chip">+1h30</span>` : ""}
        </td>
        <td><strong>${escapeHtml(row.property_address)}</strong><small>${escapeHtml(row.interested_address || "")}</small></td>
        <td>${escapeHtml(row.broker)}</td>
        <td>${escapeHtml(row.customer_name)}</td>
        <td>${formatDate(row.operation_date)}<small>${escapeHtml(row.operation_time || "")}</small></td>
        <td>${escapeHtml(row.phone || "-")}</td>
        <td>${escapeHtml(row.document_note || "-")}</td>
        <td>${returnButton(row)}</td>
      </tr>
    `;
  }

  function cardTemplate(row) {
    const late = isLate(row);
    return `
      <article class="movement-card ${late ? "late-card" : ""}">
        <div class="card-top">
          <span class="badge ${statusClass(row.status)}">${escapeHtml(row.status)}</span>
          ${late ? `<span class="late-chip">Atrasada</span>` : ""}
        </div>
        <h3>${escapeHtml(row.property_address)}</h3>
        <dl>
          <div><dt>Responsavel</dt><dd>${escapeHtml(row.broker)}</dd></div>
          <div><dt>Cliente</dt><dd>${escapeHtml(row.customer_name)}</dd></div>
          <div><dt>Data/Hora</dt><dd>${formatDate(row.operation_date)} ${escapeHtml(row.operation_time || "")}</dd></div>
          <div><dt>Telefone</dt><dd>${escapeHtml(row.phone || "-")}</dd></div>
          <div><dt>Obs.</dt><dd>${escapeHtml(row.document_note || "-")}</dd></div>
        </dl>
        ${returnButton(row)}
      </article>
    `;
  }

  function returnButton(row) {
    if (row.status === STATUS.RETURNED) return `<span class="done">Disponivel</span>`;
    if (row.status === STATUS.DELIVERED) return `<span class="done">Entregue</span>`;
    return `<button class="return-button" type="button" data-return="${row.id}">Marcar como Devolvido</button>`;
  }

  function bindEvents() {
    const movementForm = document.getElementById("movement-form");
    if (movementForm) movementForm.addEventListener("submit", handleSubmit);
    if (movementForm) {
      movementForm.elements.property_address?.addEventListener("input", (event) => {
        event.target.setCustomValidity("");
      });
      movementForm.elements.property_address?.addEventListener("keydown", (event) => {
        if (event.key !== "+" && event.code !== "NumpadAdd") return;
        event.preventDefault();
        addMovementAddress(movementForm);
      });
      movementForm.addEventListener("click", (event) => {
        const addButton = event.target.closest("[data-add-movement-address]");
        if (addButton) addMovementAddress(movementForm);

        const removeButton = event.target.closest("[data-remove-movement-address]");
        if (removeButton) removeButton.closest("[data-selected-address]")?.remove();
      });
    }
    document.querySelectorAll("[data-manage-team]").forEach((button) => {
      button.addEventListener("click", () => {
        state.teamManagerOpen = true;
        state.teamEditingId = null;
        state.teamError = "";
        render();
        document.getElementById("team-name")?.focus();
      });
    });
    document.querySelectorAll("[data-close-team]").forEach((element) => {
      element.addEventListener("click", (event) => {
        if (event.target !== element && !event.target.matches("[data-close-team]")) return;
        state.teamManagerOpen = false;
        state.teamEditingId = null;
        state.teamError = "";
        render();
      });
    });
    document.querySelectorAll("[data-edit-team]").forEach((button) => {
      button.addEventListener("click", () => {
        state.teamEditingId = button.dataset.editTeam;
        state.teamError = "";
        render();
        document.getElementById("team-name")?.focus();
      });
    });
    document.querySelectorAll("[data-delete-team]").forEach((button) => {
      button.addEventListener("click", () => deleteTeamMember(button.dataset.deleteTeam));
    });
    document.querySelectorAll("[data-cancel-team-edit]").forEach((button) => {
      button.addEventListener("click", () => {
        state.teamEditingId = null;
        state.teamError = "";
        render();
      });
    });
    document.querySelectorAll("[data-sheet]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeSheet = button.dataset.sheet;
        state.search = "";
        render();
      });
    });

    const search = document.getElementById("search");
    if (search) search.addEventListener("input", (event) => {
      state.search = event.target.value;
      render();
      focusAtEnd("search");
    });

    const catalogSearch = document.getElementById("catalog-search");
    if (catalogSearch) catalogSearch.addEventListener("input", (event) => {
      state.search = event.target.value;
      render();
      focusAtEnd("catalog-search");
    });

    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.status = button.dataset.filter;
        render();
      });
    });
    document.querySelectorAll("[data-return]").forEach((button) => {
      button.addEventListener("click", () => markReturned(button.dataset.return));
    });
    document.querySelectorAll("[data-add-catalog]").forEach((button) => {
      button.addEventListener("click", () => {
        state.editor = { type: "catalog", mode: "add", sheet: button.dataset.addCatalog, record: {} };
        render();
      });
    });
    document.querySelectorAll("[data-edit-catalog]").forEach((button) => {
      button.addEventListener("click", () => {
        const record = findCatalogRecord(button.dataset.editCatalog);
        state.editor = { type: "catalog", mode: "edit", sheet: record.sheet_name, record };
        render();
      });
    });
    document.querySelectorAll("[data-delete-catalog]").forEach((button) => {
      button.addEventListener("click", () => deleteCatalogRecord(button.dataset.deleteCatalog));
    });
    document.querySelectorAll("[data-add-key]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedKeyId = null;
        state.editor = { type: "key", mode: "add", record: {} };
        render();
      });
    });
    document.querySelectorAll("[data-add-key-slot]").forEach((button) => {
      button.addEventListener("click", () => {
        const [gaveta, coluna, categoria] = button.dataset.addKeySlot.split("|");
        state.selectedKeyId = null;
        state.editor = {
          type: "key",
          mode: "add",
          record: { gaveta, coluna, categoria, quantidade: 1, enderecos: "" },
        };
        render();
      });
    });
    document.querySelectorAll("[data-open-key]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedKeyId = button.dataset.openKey;
        render();
      });
    });
    document.querySelectorAll("[data-edit-key]").forEach((button) => {
      button.addEventListener("click", () => {
        const record = state.keyLocations.find((item) => item.id === button.dataset.editKey);
        state.selectedKeyId = null;
        state.editor = { type: "key", mode: "edit", record };
        render();
      });
    });
    document.querySelectorAll("[data-delete-key]").forEach((button) => {
      button.addEventListener("click", () => deleteKeyLocation(button.dataset.deleteKey));
    });
    document.querySelectorAll("[data-close-dialog]").forEach((element) => {
      element.addEventListener("click", (event) => {
        if (event.target !== element && !event.target.matches("[data-close-dialog]")) return;
        state.selectedKeyId = null;
        render();
      });
    });
    document.querySelectorAll("[data-cancel-editor]").forEach((button) => {
      button.addEventListener("click", () => {
        state.editor = null;
        render();
      });
    });

    const catalogForm = document.getElementById("catalog-form");
    if (catalogForm) catalogForm.addEventListener("submit", handleCatalogSubmit);

    const keyForm = document.getElementById("key-form");
    if (keyForm) keyForm.addEventListener("submit", handleKeySubmit);

    const teamForm = document.getElementById("team-form");
    if (teamForm) teamForm.addEventListener("submit", handleTeamSubmit);
  }

  function selectedMovementAddresses(form, includeCurrent = true) {
    const addresses = [...form.querySelectorAll("[data-selected-address]")].map(
      (item) => item.dataset.selectedAddress
    );
    const currentAddress = String(form.elements.property_address?.value || "").trim();
    if (includeCurrent && currentAddress) addresses.push(currentAddress);

    const uniqueAddresses = new Map();
    addresses.forEach((address) => {
      if (!uniqueAddresses.has(normalize(address))) uniqueAddresses.set(normalize(address), address);
    });
    return [...uniqueAddresses.values()];
  }

  function addMovementAddress(form) {
    const input = form.elements.property_address;
    const address = String(input.value || "").trim();
    if (!address) {
      input.setCustomValidity("Digite ou selecione um endereco para adicionar.");
      input.reportValidity();
      return;
    }

    input.setCustomValidity("");
    const alreadySelected = selectedMovementAddresses(form, false).some(
      (selectedAddress) => normalize(selectedAddress) === normalize(address)
    );
    if (alreadySelected) {
      input.value = "";
      input.focus();
      return;
    }

    const item = document.createElement("span");
    item.className = "selected-address";
    item.dataset.selectedAddress = address;

    const addressText = document.createElement("span");
    addressText.textContent = address;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.dataset.removeMovementAddress = "";
    removeButton.title = "Remover este imovel";
    removeButton.setAttribute("aria-label", `Remover ${address}`);
    removeButton.textContent = "x";

    item.append(addressText, removeButton);
    document.getElementById("selected-movement-addresses")?.append(item);
    input.value = "";
    input.focus();
  }

  async function handleTeamSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return;

    const duplicate = state.teamMembers.some(
      (member) => member.id !== state.teamEditingId && normalize(member.name) === normalize(name)
    );
    if (duplicate) {
      state.teamError = "Esse nome ja esta cadastrado na equipe.";
      render();
      return;
    }

    state.teamError = "";
    if (state.connected) {
      const result = state.teamEditingId
        ? await state.client.from("team_members").update({ name }).eq("id", state.teamEditingId)
        : await state.client.from("team_members").insert({ name });
      if (result.error) {
        state.teamError = result.error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else if (state.teamEditingId) {
      state.teamMembers = state.teamMembers.map((member) =>
        member.id === state.teamEditingId ? { ...member, name } : member
      );
      saveTeamDemo();
    } else {
      state.teamMembers = [...state.teamMembers, { id: crypto.randomUUID(), name }];
      saveTeamDemo();
    }

    state.teamEditingId = null;
    render();
  }

  async function deleteTeamMember(id) {
    const member = state.teamMembers.find((item) => item.id === id);
    if (!member) return;
    if (state.teamMembers.length === 1) {
      state.teamError = "A equipe precisa ter pelo menos uma pessoa cadastrada.";
      render();
      return;
    }
    const confirmed = window.confirm(`Excluir ${member.name} da equipe?`);
    if (!confirmed) return;

    state.teamError = "";
    if (state.connected) {
      const { error } = await state.client.from("team_members").delete().eq("id", id);
      if (error) {
        state.teamError = error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else {
      state.teamMembers = state.teamMembers.filter((item) => item.id !== id);
      saveTeamDemo();
    }

    if (state.teamEditingId === id) state.teamEditingId = null;
    render();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const addressInput = event.currentTarget.elements.property_address;
    const addresses = selectedMovementAddresses(event.currentTarget);
    if (!addresses.length) {
      addressInput.setCustomValidity("Adicione pelo menos um imovel a retirada.");
      addressInput.reportValidity();
      return;
    }
    addressInput.setCustomValidity("");

    const basePayload = {
      broker: form.get("broker"),
      status: form.get("status"),
      customer_name: form.get("customer_name").trim(),
      operation_date: today(),
      operation_time: currentTime(),
      phone: form.get("phone").trim(),
      document_note: form.get("document_note").trim(),
      interested_address: "",
      returned_at: form.get("status") === STATUS.RETURNED ? new Date().toISOString() : null,
    };
    const payloads = addresses.map((propertyAddress) => ({
      ...basePayload,
      property_address: propertyAddress,
    }));

    if (state.connected) {
      const { error } = await state.client.from("key_movements").insert(payloads);
      if (error) {
        state.error = error.message;
        render();
      }
      return;
    }

    const createdAt = new Date().toISOString();
    state.rows.unshift(
      ...payloads.map((payload) => ({
        ...payload,
        id: crypto.randomUUID(),
        created_at: createdAt,
      }))
    );
    saveDemo();
    event.currentTarget.reset();
    render();
  }

  async function markReturned(id) {
    if (state.connected) {
      const { error } = await state.client
        .from("key_movements")
        .update({ status: STATUS.RETURNED, returned_at: new Date().toISOString() })
        .eq("id", id);
      if (error) {
        state.error = error.message;
        render();
      }
      return;
    }

    state.rows = state.rows.map((row) =>
      row.id === id ? { ...row, status: STATUS.RETURNED, returned_at: new Date().toISOString() } : row
    );
    saveDemo();
    render();
  }

  function returnedMovementTime(row) {
    const timestamp = row.returned_at || row.updated_at || row.created_at;
    if (timestamp) return new Date(timestamp).getTime();
    return operationDate(row).getTime();
  }

  async function cleanupReturnedMovements() {
    const cutoff = Date.now() - RETURNED_RETENTION_MS;
    const expiredIds = state.rows
      .filter((row) => row.status === STATUS.RETURNED && returnedMovementTime(row) <= cutoff)
      .map((row) => row.id);
    if (!expiredIds.length) return;

    if (state.connected) {
      const { error } = await state.client.from("key_movements").delete().in("id", expiredIds);
      if (error) {
        state.error = `Nao foi possivel limpar as devolvidas antigas: ${error.message}`;
        render();
        return;
      }
    }

    state.rows = state.rows.filter((row) => !expiredIds.includes(row.id));
    if (!state.connected) saveDemo();
    render();
  }

  function loadDemoTeamMembers() {
    const saved = localStorage.getItem("chaveiro-pacto-team-members");
    if (saved) return JSON.parse(saved);
    return DEFAULT_TEAM_MEMBERS.map((name, index) => ({
      id: `demo-team-${index}`,
      name,
    }));
  }

  function saveTeamDemo() {
    localStorage.setItem("chaveiro-pacto-team-members", JSON.stringify(state.teamMembers));
  }

  function loadDemoCatalog() {
    const saved = localStorage.getItem("chaveiro-pacto-catalog");
    const savedVersion = localStorage.getItem("chaveiro-pacto-catalog-seed-version");
    if (saved && savedVersion === SEED_VERSION) return JSON.parse(saved);

    const seededCatalog = Object.fromEntries(
      Object.entries(propertyCatalog).map(([sheet, rows]) => [
        sheet,
        rows.map((row, index) => catalogFromArray(sheet, row, index)),
      ])
    );

    if (saved) {
      const savedCatalog = JSON.parse(saved);
      Object.entries(savedCatalog).forEach(([sheet, rows]) => {
        if (!seededCatalog[sheet]) seededCatalog[sheet] = [];
        const existing = new Set(seededCatalog[sheet].map(catalogIdentity));
        rows.forEach((record) => {
          const identity = catalogIdentity(record);
          if (!existing.has(identity)) {
            seededCatalog[sheet].push(record);
            existing.add(identity);
          }
        });
      });
    }

    localStorage.setItem("chaveiro-pacto-catalog", JSON.stringify(seededCatalog));
    localStorage.setItem("chaveiro-pacto-catalog-seed-version", SEED_VERSION);
    return seededCatalog;
  }

  function loadDemoKeyLocations() {
    const saved = localStorage.getItem("chaveiro-pacto-key-locations");
    const savedVersion = localStorage.getItem("chaveiro-pacto-key-seed-version");
    if (saved && savedVersion === SEED_VERSION) return JSON.parse(saved);

    const seededLocations = keyMapRows.flatMap((row, rowIndex) =>
      Object.entries(row.slots).map(([letter, items], slotIndex) => ({
        id: `demo-key-${rowIndex}-${slotIndex}`,
        categoria: row.category,
        gaveta: row.drawer,
        coluna: letter,
        quantidade: items.length,
        enderecos: items.join("\n"),
      }))
    );

    if (saved) {
      JSON.parse(saved).forEach((savedLocation) => {
        const index = seededLocations.findIndex(
          (location) =>
            String(location.gaveta) === String(savedLocation.gaveta) &&
            location.coluna === savedLocation.coluna
        );

        if (index === -1) {
          seededLocations.push(savedLocation);
          return;
        }

        const addresses = new Map();
        [...splitAddresses(seededLocations[index].enderecos), ...splitAddresses(savedLocation.enderecos)].forEach(
          (address) => addresses.set(normalize(address), address)
        );
        const mergedAddresses = [...addresses.values()];
        seededLocations[index] = {
          ...seededLocations[index],
          categoria: savedLocation.categoria || seededLocations[index].categoria,
          quantidade: mergedAddresses.length,
          enderecos: mergedAddresses.join("\n"),
        };
      });
    }

    localStorage.setItem("chaveiro-pacto-key-locations", JSON.stringify(seededLocations));
    localStorage.setItem("chaveiro-pacto-key-seed-version", SEED_VERSION);
    return seededLocations;
  }

  function catalogIdentity(record) {
    const address = normalize(record.endereco).trim();
    if (address) return `${record.sheet_name || ""}|${address}`;
    return `${record.sheet_name || ""}|${PROPERTY_KEYS.map((key) => normalize(record[key]).trim()).join("|")}`;
  }

  function catalogFromArray(sheet, row, index) {
    const record = { id: `demo-${sheet}-${index}`, sheet_name: sheet };
    PROPERTY_KEYS.forEach((key, keyIndex) => {
      record[key] = row[keyIndex] || "";
    });
    record.tipo_imovel = defaultPropertyType(sheet);
    return record;
  }

  function defaultPropertyType(sheet) {
    if (sheet === "CASASeSOBRADOS") return "CASA";
    if (sheet === "SALASeBARRACOES") return "SALA";
    return "APARTAMENTO";
  }

  function findCatalogRecord(id) {
    return Object.values(state.catalog).flat().find((record) => record.id === id);
  }

  function saveReferenceDemo() {
    localStorage.setItem("chaveiro-pacto-catalog", JSON.stringify(state.catalog));
    localStorage.setItem("chaveiro-pacto-key-locations", JSON.stringify(state.keyLocations));
  }

  async function handleCatalogSubmit(event) {
    event.preventDefault();
    state.error = "";
    const form = new FormData(event.currentTarget);
    const payload = {
      sheet_name: state.editor.sheet,
      tipo_imovel: form.get("tipo_imovel"),
      placa: form.get("placa").trim(),
      valor: form.get("valor").trim(),
      bairro: form.get("bairro").trim(),
      referencia: form.get("referencia").trim(),
      chaveiro: form.get("chaveiro").trim(),
      endereco: form.get("endereco").trim(),
      proprietario: form.get("proprietario").trim(),
      taxas: form.get("taxas").trim(),
    };

    if (state.editor.mode === "add") {
      const keyResult = payload.chaveiro
        ? await addAddressToManualKeychain(payload.tipo_imovel, payload.endereco, payload.chaveiro)
        : await addAddressToKeychain(payload.tipo_imovel, payload.endereco);
      if (!keyResult.ok) {
        state.error = keyResult.message;
        render();
        return;
      }
      if (!payload.chaveiro) {
        payload.chaveiro = keyResult.code;
      }
    }

    if (state.connected) {
      const query =
        state.editor.mode === "edit"
          ? state.client.from("property_catalog").update(payload).eq("id", state.editor.record.id)
          : state.client.from("property_catalog").insert(payload);
      const { error } = await query;
      if (error) {
        state.error = error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else {
      const sheetRows = state.catalog[payload.sheet_name] || [];
      if (state.editor.mode === "edit") {
        state.catalog[payload.sheet_name] = sheetRows.map((record) =>
          record.id === state.editor.record.id ? { ...record, ...payload } : record
        );
      } else {
        state.catalog[payload.sheet_name] = [
          ...sheetRows,
          { id: crypto.randomUUID(), ...payload },
        ];
      }
      saveReferenceDemo();
    }

    state.editor = null;
    render();
  }

  async function deleteCatalogRecord(id) {
    const record = findCatalogRecord(id);
    if (!record) return;
    const confirmed = window.confirm(`Excluir o imóvel "${record.endereco || record.referencia || ""}"?`);
    if (!confirmed) return;

    state.error = "";
    if (state.connected) {
      const keyResult = await removeAddressFromKeychain(record);
      if (!keyResult.ok) {
        state.error = keyResult.message;
        render();
        return;
      }
      const { error } = await state.client.from("property_catalog").delete().eq("id", id);
      if (error) {
        state.error = error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else {
      state.catalog[record.sheet_name] = (state.catalog[record.sheet_name] || []).filter(
        (item) => item.id !== id
      );
      removeAddressFromKeychain(record);
      saveReferenceDemo();
    }

    if (state.editor?.record?.id === id) state.editor = null;
    render();
  }

  async function removeAddressFromKeychain(propertyRecord) {
    const parsed = parseKeyCode(propertyRecord.chaveiro);
    if (!parsed || !propertyRecord.endereco) return { ok: true };

    const keyRecord = state.keyLocations.find(
      (item) => String(item.gaveta).trim() === parsed.gaveta && item.coluna === parsed.coluna
    );
    if (!keyRecord) return { ok: true };

    const remaining = splitAddresses(keyRecord.enderecos).filter(
      (address) => normalize(address) !== normalize(propertyRecord.endereco)
    );

    if (remaining.length === splitAddresses(keyRecord.enderecos).length) return { ok: true };

    if (state.connected) {
      const result = remaining.length
        ? await state.client
            .from("key_locations")
            .update({
              enderecos: remaining.join("\n"),
              quantidade: remaining.length,
            })
            .eq("id", keyRecord.id)
        : await state.client.from("key_locations").delete().eq("id", keyRecord.id);

      if (result.error) return { ok: false, message: result.error.message };
      await loadReferenceTables();
      return { ok: true };
    }

    if (remaining.length) {
      state.keyLocations = state.keyLocations.map((item) =>
        item.id === keyRecord.id
          ? { ...item, enderecos: remaining.join("\n"), quantidade: remaining.length }
          : item
      );
    } else {
      state.keyLocations = state.keyLocations.filter((item) => item.id !== keyRecord.id);
    }
    state.keyMap = groupKeyLocations(state.keyLocations);
    return { ok: true };
  }

  async function addAddressToKeychain(type, address) {
    const option = PROPERTY_TYPES[type];
    if (!option || !address) return { ok: false, message: "Tipo de imóvel ou endereço inválido." };
    const slot = findAvailableKeySlot(option);
    if (!slot) {
      return {
        ok: false,
        message: `Não tem chaveiros disponíveis para ${option.label}. Todas as posições já estão com 2 ou mais endereços.`,
      };
    }

    const code = `${slot.gaveta}${slot.coluna}`;
    const enderecos = slot.record
      ? [...splitAddresses(slot.record.enderecos), address].join("\n")
      : address;
    const payload = {
      categoria: option.category,
      gaveta: slot.gaveta,
      coluna: slot.coluna,
      quantidade: splitAddresses(enderecos).length,
      enderecos,
    };

    if (state.connected) {
      const result = slot.record
        ? await state.client.from("key_locations").update(payload).eq("id", slot.record.id)
        : await state.client.from("key_locations").insert(payload);
      if (result.error) return { ok: false, message: result.error.message };
      await loadReferenceTables();
      return { ok: true, code };
    }

    if (slot.record) {
      state.keyLocations = state.keyLocations.map((record) =>
        record.id === slot.record.id ? { ...record, ...payload } : record
      );
    } else {
      state.keyLocations = [...state.keyLocations, { id: crypto.randomUUID(), ...payload }];
    }
    state.keyMap = groupKeyLocations(state.keyLocations);
    saveReferenceDemo();
    return { ok: true, code };
  }

  async function addAddressToManualKeychain(type, address, code) {
    const option = PROPERTY_TYPES[type];
    const parsed = parseKeyCode(code);
    if (!option || !address) return { ok: false, message: "Tipo de imóvel ou endereço inválido." };
    if (!parsed) return { ok: false, message: "Informe o chaveiro manual no formato 5A, 6B, 7C..." };

    const record = state.keyLocations.find(
      (item) => String(item.gaveta).trim() === parsed.gaveta && item.coluna === parsed.coluna
    );
    const enderecos = record ? [...splitAddresses(record.enderecos), address].join("\n") : address;
    const payload = {
      categoria: option.category,
      gaveta: parsed.gaveta,
      coluna: parsed.coluna,
      quantidade: splitAddresses(enderecos).length,
      enderecos,
    };

    if (state.connected) {
      const result = record
        ? await state.client.from("key_locations").update(payload).eq("id", record.id)
        : await state.client.from("key_locations").insert(payload);
      if (result.error) return { ok: false, message: result.error.message };
      await loadReferenceTables();
      return { ok: true, code: `${parsed.gaveta}${parsed.coluna}` };
    }

    if (record) {
      state.keyLocations = state.keyLocations.map((item) =>
        item.id === record.id ? { ...item, ...payload } : item
      );
    } else {
      state.keyLocations = [...state.keyLocations, { id: crypto.randomUUID(), ...payload }];
    }
    state.keyMap = groupKeyLocations(state.keyLocations);
    saveReferenceDemo();
    return { ok: true, code: `${parsed.gaveta}${parsed.coluna}` };
  }

  function parseKeyCode(code) {
    const match = String(code || "")
      .trim()
      .toUpperCase()
      .match(/^(\d+)\s*([A-I])$/);
    if (!match) return null;
    return { gaveta: match[1], coluna: match[2] };
  }

  function findAvailableKeySlot(option) {
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
    for (let targetCount = 0; targetCount <= 1; targetCount += 1) {
      for (const gaveta of option.drawers) {
        for (const coluna of letters) {
          const record = state.keyLocations.find(
            (item) => String(item.gaveta).trim() === gaveta && item.coluna === coluna
          );
          const count = record ? splitAddresses(record.enderecos).length : 0;
          if (count === targetCount) return { record, gaveta, coluna };
        }
      }
    }
    return null;
  }

  function splitAddresses(value) {
    return String(value || "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function focusAtEnd(id) {
    const input = document.getElementById(id);
    if (!input) return;
    input.focus();
    const end = input.value.length;
    input.setSelectionRange(end, end);
  }

  async function handleKeySubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      categoria: form.get("categoria").trim(),
      gaveta: form.get("gaveta").trim(),
      coluna: form.get("coluna"),
      quantidade: Number(form.get("quantidade")) || 1,
      enderecos: form.get("enderecos").trim(),
    };

    if (state.connected) {
      const query =
        state.editor.mode === "edit"
          ? state.client.from("key_locations").update(payload).eq("id", state.editor.record.id)
          : state.client.from("key_locations").insert(payload);
      const { error } = await query;
      if (error) {
        state.error = error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else {
      if (state.editor.mode === "edit") {
        state.keyLocations = state.keyLocations.map((record) =>
          record.id === state.editor.record.id ? { ...record, ...payload } : record
        );
      } else {
        state.keyLocations = [...state.keyLocations, { id: crypto.randomUUID(), ...payload }];
      }
      state.keyMap = groupKeyLocations(state.keyLocations);
      saveReferenceDemo();
    }

    state.editor = null;
    render();
  }

  async function deleteKeyLocation(id) {
    const record = state.keyLocations.find((item) => item.id === id);
    if (!record) return;
    const confirmed = window.confirm(`Excluir o chaveiro ${record.gaveta}${record.coluna}?`);
    if (!confirmed) return;

    state.error = "";
    if (state.connected) {
      const { error } = await state.client.from("key_locations").delete().eq("id", id);
      if (error) {
        state.error = error.message;
        render();
        return;
      }
      await loadReferenceTables();
    } else {
      state.keyLocations = state.keyLocations.filter((item) => item.id !== id);
      state.keyMap = groupKeyLocations(state.keyLocations);
      saveReferenceDemo();
    }

    state.selectedKeyId = null;
    if (state.editor?.record?.id === id) state.editor = null;
    render();
  }

  function saveDemo() {
    localStorage.setItem("chaveiro-pacto-demo", JSON.stringify(state.rows));
  }

  async function loadRows() {
    if (!hasSupabase || !window.supabase) {
      const saved = localStorage.getItem("chaveiro-pacto-demo");
      state.rows = saved ? JSON.parse(saved) : demoRows;
      if (!saved) saveDemo();
      state.connected = false;
      state.loading = false;
      await cleanupReturnedMovements();
      render();
      return;
    }

    state.client = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
    const { data, error } = await state.client
      .from("key_movements")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      state.error = error.message;
      state.rows = demoRows;
      render();
      return;
    }

    state.rows = data || [];
    await loadReferenceTables();
    state.connected = true;
    await cleanupReturnedMovements();
    state.channel = state.client
      .channel("key-movements-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "key_movements" }, syncRealtime)
      .on("postgres_changes", { event: "*", schema: "public", table: "property_catalog" }, syncRealtime)
      .on("postgres_changes", { event: "*", schema: "public", table: "key_locations" }, syncRealtime)
      .on("postgres_changes", { event: "*", schema: "public", table: "team_members" }, syncRealtime)
      .subscribe();
    render();
  }

  async function loadReferenceTables() {
    const [catalogResult, keyMapResult, teamResult] = await Promise.all([
      state.client.from("property_catalog").select("*").order("created_at", { ascending: true }),
      state.client.from("key_locations").select("*").order("gaveta", { ascending: true }),
      state.client.from("team_members").select("*").order("name", { ascending: true }),
    ]);

    if (catalogResult.error || keyMapResult.error || teamResult.error) {
      const referenceError = catalogResult.error || keyMapResult.error || teamResult.error;
      state.error = referenceError.message;
      return;
    }

    state.catalog = groupCatalog(catalogResult.data || []);
    state.keyLocations = keyMapResult.data || [];
    state.keyMap = groupKeyLocations(state.keyLocations);
    state.teamMembers = teamResult.data || [];
  }

  function groupCatalog(records) {
    return records.reduce(
      (grouped, record) => {
        if (!grouped[record.sheet_name]) grouped[record.sheet_name] = [];
        grouped[record.sheet_name].push({
          ...record,
          tipo_imovel: record.tipo_imovel || defaultPropertyType(record.sheet_name),
        });
        return grouped;
      },
      { APARTAMENTOS: [], CASASeSOBRADOS: [], SALASeBARRACOES: [] }
    );
  }

  function groupKeyLocations(records) {
    const grouped = new Map();
    keyMapRows.forEach((row) => {
      grouped.set(String(row.drawer), {
        category: row.category || "",
        drawer: String(row.drawer),
        slots: {},
      });
    });

    records.forEach((record) => {
      const key = String(record.gaveta);
      if (!grouped.has(key)) {
        grouped.set(key, { category: record.categoria || "", drawer: record.gaveta, slots: {} });
      }
      grouped.get(key).slots[record.coluna] = {
        id: record.id,
        quantidade: record.quantidade,
        items: String(record.enderecos || "")
          .split(/\r?\n/)
          .map((item) => item.trim())
          .filter(Boolean),
      };
    });
    return [...grouped.values()];
  }

  function syncRealtime(payload) {
    if (
      payload.table === "property_catalog" ||
      payload.table === "key_locations" ||
      payload.table === "team_members"
    ) {
      loadReferenceTables().then(render);
      return;
    }

    if (payload.eventType === "INSERT") {
      state.rows = [payload.new, ...state.rows.filter((row) => row.id !== payload.new.id)];
    }
    if (payload.eventType === "UPDATE") {
      state.rows = state.rows.map((row) => (row.id === payload.new.id ? payload.new : row));
    }
    if (payload.eventType === "DELETE") {
      state.rows = state.rows.filter((row) => row.id !== payload.old.id);
    }
    render();
  }

  render();
  loadRows();
  setInterval(render, 60 * 1000);
  setInterval(cleanupReturnedMovements, RETURNED_CLEANUP_INTERVAL_MS);
})();
