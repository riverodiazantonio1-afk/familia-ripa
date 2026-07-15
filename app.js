/* Application Logic - Organización Familiar */

// Master Menu Data (Section 7 from specifications)
const DEFAULT_MENU = {
  personasBase: 6,
  dias: [
    {
      dia: "lunes",
      desayuno: {
        nombre: "Tortilla de jamón",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "jamón en taquitos", cantidad: 50, unidad: "g", seccion: "frescos" }
        ]
      },
      comida: {
        nombre: "Lentejas estofadas con chorizo",
        ingredientes: [
          { item: "lentejas cocidas (bote)", cantidad: 0.5, unidad: "bote", seccion: "conservas" },
          { item: "chorizo para guisar", cantidad: 30, unidad: "g", seccion: "frescos" },
          { item: "verdura para sofrito", cantidad: 40, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "lechuga", cantidad: 0.25, unidad: "ud", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      },
      merienda: {
        nombre: "Yogur natural",
        ingredientes: [
          { item: "yogur natural", cantidad: 1, unidad: "ud", seccion: "lácteos" }
        ]
      },
      cena: {
        nombre: "Pollo a la plancha",
        ingredientes: [
          { item: "pechuga de pollo", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "martes",
      desayuno: {
        nombre: "Lomo a la plancha + pimientos del piquillo",
        ingredientes: [
          { item: "cinta de lomo de cerdo", cantidad: 120, unidad: "g", seccion: "frescos" },
          { item: "pimientos del piquillo", cantidad: 50, unidad: "g", seccion: "conservas" }
        ]
      },
      comida: {
        nombre: "Merluza o bacalao a la plancha",
        ingredientes: [
          { item: "filete de merluza o bacalao", cantidad: 150, unidad: "g", seccion: "congelados" }
        ],
        acompañamiento: {
          tipo: "verdura salteada",
          ingredientes: [
            { item: "verdura variada para saltear", cantidad: 150, unidad: "g", seccion: "congelados" }
          ]
        }
      },
      merienda: {
        nombre: "Kéfir",
        ingredientes: [
          { item: "kéfir", cantidad: 150, unidad: "ml", seccion: "lácteos" }
        ]
      },
      cena: {
        nombre: "Tortilla de gambas",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "gambas peladas", cantidad: 50, unidad: "g", seccion: "congelados" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "miércoles",
      desayuno: {
        nombre: "Yogur natural + pipas de calabaza",
        ingredientes: [
          { item: "yogur natural", cantidad: 1, unidad: "ud", seccion: "lácteos" },
          { item: "pipas de calabaza", cantidad: 15, unidad: "g", seccion: "despensa" }
        ]
      },
      comida: {
        nombre: "Filete de pollo o ternera a la plancha",
        ingredientes: [
          { item: "pechuga de pollo o filete ternera", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "puré de patata o calabaza",
          ingredientes: [
            { item: "patata o calabaza picada", cantidad: 150, unidad: "g", seccion: "frescos" }
          ]
        }
      },
      merienda: {
        nombre: "Tortilla francesa pequeña",
        ingredientes: [
          { item: "huevos", cantidad: 1, unidad: "ud", seccion: "frescos" }
        ]
      },
      cena: {
        nombre: "Salmón a la plancha u horno",
        ingredientes: [
          { item: "salmón fresco o congelado", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "jueves",
      desayuno: {
        nombre: "Aguacate + caballa en lata",
        ingredientes: [
          { item: "aguacate", cantidad: 0.5, unidad: "ud", seccion: "frescos" },
          { item: "caballa en conserva", cantidad: 1, unidad: "lata", seccion: "conservas" }
        ]
      },
      comida: {
        nombre: "Tortilla de atún",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "atún en conserva", cantidad: 1, unidad: "lata", seccion: "conservas" }
        ],
        acompañamiento: {
          tipo: "gazpacho envasado",
          ingredientes: [
            { item: "gazpacho envasado", cantidad: 250, unidad: "ml", seccion: "lácteos" }
          ]
        }
      },
      merienda: {
        nombre: "Almendras",
        ingredientes: [
          { item: "almendras crudas o tostadas", cantidad: 25, unidad: "g", seccion: "despensa" }
        ]
      },
      cena: {
        nombre: "Lomo de cerdo a la plancha",
        ingredientes: [
          { item: "cinta de lomo de cerdo", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "viernes",
      desayuno: {
        nombre: "Tortilla de queso",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "queso rallado", cantidad: 30, unidad: "g", seccion: "frescos" }
        ]
      },
      comida: {
        nombre: "Garbanzos con verduras",
        ingredientes: [
          { item: "garbanzos cocidos (bote)", cantidad: 0.5, unidad: "bote", seccion: "conservas" },
          { item: "verdura variada para sofrito", cantidad: 100, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "lechuga", cantidad: 0.25, unidad: "ud", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      },
      merienda: {
        nombre: "Embutido (jamón o lomo)",
        ingredientes: [
          { item: "jamón serrano o lomo emb.", cantidad: 50, unidad: "g", seccion: "frescos" }
        ]
      },
      cena: {
        nombre: "Ternera a la plancha",
        ingredientes: [
          { item: "filete de ternera", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "sábado",
      desayuno: {
        nombre: "Fruta + kéfir",
        ingredientes: [
          { item: "fruta variada de temporada", cantidad: 1, unidad: "ud", seccion: "frescos" },
          { item: "kéfir", cantidad: 150, unidad: "ml", seccion: "lácteos" }
        ]
      },
      comida: {
        nombre: "Solomillo a la plancha",
        ingredientes: [
          { item: "solomillo de cerdo o ternera", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "verdura asada",
          ingredientes: [
            { item: "verdura para asar (calabacín, etc)", cantidad: 150, unidad: "g", seccion: "frescos" }
          ]
        }
      },
      merienda: {
        nombre: "Nueces",
        ingredientes: [
          { item: "nueces peladas", cantidad: 25, unidad: "g", seccion: "despensa" }
        ]
      },
      cena: {
        nombre: "Tortilla de setas y mejillón",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "setas picadas", cantidad: 50, unidad: "g", seccion: "frescos" },
          { item: "mejillones en conserva", cantidad: 1, unidad: "lata", seccion: "conservas" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" }
          ]
        }
      }
    },
    {
      dia: "domingo",
      desayuno: {
        nombre: "Tortilla de pavo",
        ingredientes: [
          { item: "huevos", cantidad: 2, unidad: "ud", seccion: "frescos" },
          { item: "pechuga de pavo en taquitos", cantidad: 50, unidad: "g", seccion: "frescos" }
        ]
      },
      comida: {
        nombre: "Paella de marisco o mixta",
        ingredientes: [
          { item: "arroz redondo", cantidad: 80, unidad: "g", seccion: "despensa" },
          { item: "preparado de marisco (paella)", cantidad: 100, unidad: "g", seccion: "congelados" },
          { item: "caldo de pescado o verduras", cantidad: 250, unidad: "ml", seccion: "conservas" }
        ]
      },
      merienda: {
        nombre: "Sardinas en lata",
        ingredientes: [
          { item: "sardinas en conserva", cantidad: 1, unidad: "lata", seccion: "conservas" }
        ]
      },
      cena: {
        nombre: "Pollo a la plancha",
        ingredientes: [
          { item: "pechuga de pollo", cantidad: 150, unidad: "g", seccion: "frescos" }
        ],
        acompañamiento: {
          tipo: "ensalada",
          ingredientes: [
            { item: "ensalada de bolsa", cantidad: 0.25, unidad: "bolsa", seccion: "frescos" },
            { item: "tomate", cantidad: 0.5, unidad: "ud", seccion: "frescos" }
          ]
        }
      }
    }
  ]
};

const DEFAULT_DOMESTIC = {
  familia: [
    { nombre: "Antonio", edad: 40, rol: "adulto", notas: "Teletrabajo en casa. Apoya en doblado de ropa." },
    { nombre: "Mercedes", edad: 38, rol: "adulto", notas: "A tiempo completo con niños en verano. Encargada colada." },
    { nombre: "Carolina", edad: 6, rol: "niño", notas: "Separa calcetines, lleva su ropa, estira su cama." },
    { nombre: "Rocío", edad: 5, rol: "niño", notas: "Igual que Carolina." },
    { nombre: "Jaime", edad: 3, rol: "niño", notas: "Recoge sus juguetes (rescate del suelo)." },
    { nombre: "Sofía", edad: 0, rol: "bebé", notas: "Duerme en habitación principal. Sin responsabilidades." }
  ],
  temporada: "verano",
  adultoA: "Antonio",
  adultoB: "Mercedes",
  rutinaDiaria: {
    mañana: [
      { tarea: "Vestirse \"Hasta los Zapatos\" (crucial para activarse)", responsable: "Mercedes y Antonio", duracionMin: null },
      { tarea: "Iniciar lavadora (máx. 1 al día para evitar acumulaciones)", responsable: "adultos", duracionMin: null },
      { tarea: "Camas Rápidas (ventilar/estirar matrimonial + ayudar a niñas de 6 y 5)", responsable: "adultos + niñas", duracionMin: null },
      { tarea: "Vaciar el lavavajillas (2 min para liberar encimera)", responsable: "adultos", duracionMin: 2 },
      { tarea: "Swish & Swipe (pasada exprés al lavabo e inodoro de los 2 baños)", responsable: "adultos", duracionMin: null },
      { tarea: "Apagar Puntos Calientes (2 min: encimera coc., barra div., vajillero)", responsable: "adultos", duracionMin: 2 }
    ],
    tardeNoche: [
      { tarea: "Gestión de la lavadora (sacar y tender o pasar a secadora)", responsable: "Mercedes o Antonio", duracionMin: null },
      { tarea: "Doblado en el Sofá/Mesa (doblar colada del día en zona común)", responsable: "Mercedes y Antonio", duracionMin: null },
      { tarea: "Guardar Ropa (niñas separan calcetines y llevan pilas; Jaime ayuda con lo suyo)", responsable: "Carolina + Rocío + Jaime", duracionMin: null },
      { tarea: "Rescate del suelo (5 min: recoger juguetes/calcetines/cojines con alarma)", responsable: "toda la familia", duracionMin: 5 },
      { tarea: "Brillar el fregadero (5 min: platos en lavavajillas y fregadero limpio/seco)", responsable: "adultos", duracionMin: 5 },
      { tarea: "Revisión de Puntos Calientes (2 min: segunda pasada de control)", responsable: "adultos", duracionMin: 2 },
      { tarea: "Preparar el Día Siguiente (3 min: seleccionar ropa adultos y niños)", responsable: "adultos", duracionMin: 3 }
    ]
  },
  zonasSemanales: {
    lunes: { zona: "Zona 1: Distribuidor y vajillero", tareas: ["Limpiar polvo a muebles de entrada", "Revisar/tirar papeles acumulados", "Pasar la aspiradora rápido por el recibidor"] },
    martes: { zona: "Zona 2: Cocina - Salón (Espacio Conjunto)", tareas: ["Limpieza interior profunda del microondas", "Limpiar los frontales de los muebles de cocina", "Repasar mesa/barra divisoria"] },
    miércoles: { zona: "Zona 3: Baño Infantil y Cuartos de Niños", tareas: ["Limpiar espejo y azulejos del baño infantil", "Fregar inodoro y bañera del baño infantil", "Cambiar toallas de los niños"] },
    jueves: { zona: "Zona 4: Habitación Principal y Baño de Adultos", tareas: ["Cambiar sábanas matrimonial y cuna del bebé", "Quitar polvo a mesitas de noche y cabecero", "Limpiar espejo y lavabo del baño adultos"] },
    viernes: { zona: "Zona 5: Lavadero y segunda pasada al Salón", tareas: ["Limpiar filtro de la lavadora y secadora", "Pasar paño exterior a electrodomésticos", "Tirar botes vacíos de detergente", "Sacudir/aspirar los cojines del sofá del salón"] }
  },
  bendicionSemanal: [
    { tarea: "Aspirar suelos de toda la casa y vaciar todas las papeleras (bolsas nuevas)", respRol: "Adulto A" },
    { tarea: "Mopa/fregado rápido (zonas paso) y plumero atrapapolvo en superficies", respRol: "Adulto B" },
    { tarea: "Pasada rápida a cristales de puertas o ventanas con huellas de dedos", respRol: "Ambos" }
  ],
  puntosCalientes: [
    "Encimera de la cocina",
    "Encimera divisoria cocina-salón",
    "Mueble vajillero del salón",
    "El suelo (zona de aterrizaje)"
  ]
};

// Global App State
let state = {
  currentDay: "lunes", // starts loaded with date detection
  menu: JSON.parse(JSON.stringify(DEFAULT_MENU)),
  domestic: JSON.parse(JSON.stringify(DEFAULT_DOMESTIC)),
  checkedMeals: {}, // key: day-meal (e.g. "lunes-desayuno")
  checkedRoutines: {}, // key: day-routineIndex (e.g. "lunes-mañana-2")
  checkedHotspots: {}, // key: day-hotspotIndex (e.g. "lunes-0")
  checkedWeeklyZone: {}, // key: day-taskIndex (e.g. "lunes-0")
  checkedBlessing: {}, // key: day-taskIndex (e.g. "sabado-0")
  shoppingListPurchased: {}, // key: item-name
  shoppingListCustom: [], // optional custom items
};

// Helper array for days indexing
const DIAS_SEMANA = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
const DIAS_MAP = {
  0: "domingo",
  1: "lunes",
  2: "martes",
  3: "miércoles",
  4: "jueves",
  5: "viernes",
  6: "sábado"
};

// -------------------------------------------------------------
// Life Cycle and Initialization
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initApp();
  
  // Worry Selector listener
  const selectPreocupacion = document.getElementById("select-preocupacion");
  if (selectPreocupacion) {
    selectPreocupacion.addEventListener("change", (e) => {
      switchSubTab(e.target.value);
    });
  }

  document.querySelectorAll(".focus-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      switchView("hoy");
      switchSubTab(btn.dataset.subtab);
    });
  });

  document.querySelectorAll(".app-nav .nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.view) {
        switchView(btn.dataset.view);
        if (btn.dataset.view === "hoy") switchSubTab("comida");
      } else if (btn.dataset.subtabNav) {
        switchView("hoy", btn.id);
        switchSubTab(btn.dataset.subtabNav);
      } else if (btn.hasAttribute("data-open-settings")) {
        openSettingsModal();
      }
    });
  });
  
  // Day navigation
  document.getElementById("prev-day-btn").addEventListener("click", () => navigateDay(-1));
  document.getElementById("next-day-btn").addEventListener("click", () => navigateDay(1));
  
  // Shopping list actions
  document.getElementById("btn-regenerar-compra").addEventListener("click", () => {
    state.shoppingListPurchased = {};
    saveStateToStorage();
    renderShoppingList();
    showToast("¡Lista de compra regenerada!");
  });
  
  document.getElementById("btn-limpiar-comprados").addEventListener("click", () => {
    Object.keys(state.shoppingListPurchased).forEach(k => {
      if (state.shoppingListPurchased[k]) {
        delete state.shoppingListPurchased[k];
      }
    });
    saveStateToStorage();
    renderShoppingList();
    showToast("¡Se han vaciado los elementos comprados!");
  });
  
  // Comensales changes
  document.getElementById("btn-dec-people").addEventListener("click", () => adjustComensales(-1));
  document.getElementById("btn-inc-people").addEventListener("click", () => adjustComensales(1));
  document.getElementById("input-personas").addEventListener("change", (e) => {
    let val = parseInt(e.target.value) || 6;
    if (val < 1) val = 1;
    state.menu.personasBase = val;
    saveStateToStorage();
    renderShoppingList();
  });
  
  // Quick Rescate Suelo
  document.getElementById("btn-quick-rescate").addEventListener("click", () => {
    startTimer("¡Rescate del Suelo Familiar!", 5);
  });
  
  // Family Settings actions
  document.getElementById("btn-add-member").addEventListener("click", () => openMemberModal());
  document.getElementById("form-member").addEventListener("submit", handleMemberFormSubmit);
  document.getElementById("btn-modal-cancel").addEventListener("click", closeMemberModal);
  
  // Settings Modal actions
  document.getElementById("btn-open-settings").addEventListener("click", openSettingsModal);
  document.getElementById("btn-settings-close").addEventListener("click", () => {
    closeSettingsModal();
  });
  document.getElementById("settings-modal").addEventListener("click", (e) => {
    if (e.target.id === "settings-modal") {
      closeSettingsModal();
    }
  });
  
  // Season change
  document.getElementById("select-temporada").addEventListener("change", (e) => {
    state.domestic.temporada = e.target.value;
    saveStateToStorage();
    showToast("Temporada guardada.");
  });

  // Adult assignment changes
  document.getElementById("select-adulto-a").addEventListener("change", (e) => {
    state.domestic.adultoA = e.target.value;
    saveStateToStorage();
    if (state.currentDay === "sábado") renderBlessingCard();
  });
  document.getElementById("select-adulto-b").addEventListener("change", (e) => {
    state.domestic.adultoB = e.target.value;
    saveStateToStorage();
    if (state.currentDay === "sábado") renderBlessingCard();
  });
  
  // Reset Button
  document.getElementById("btn-reset-data").addEventListener("click", () => {
    if (confirm("¿Estás seguro de que quieres restablecer todos los datos? Esto borrará tus cambios e historial de compras.")) {
      localStorage.clear();
      state = {
        currentDay: state.currentDay,
        menu: JSON.parse(JSON.stringify(DEFAULT_MENU)),
        domestic: JSON.parse(JSON.stringify(DEFAULT_DOMESTIC)),
        checkedMeals: {},
        checkedRoutines: {},
        checkedHotspots: {},
        checkedWeeklyZone: {},
        checkedBlessing: {},
        shoppingListPurchased: {},
        shoppingListCustom: []
      };
      saveStateToStorage();
      initApp();
      showToast("Datos restablecidos.");
    }
  });

  // Register PWA service worker
  registerServiceWorker();
});

function initApp() {
  loadStateFromStorage();
  detectCurrentDay();
  updateDateHeader();
  
  // Populate settings selects
  populateSettingsSelects();
  
  // Render views
  renderHoyView();
  renderWeeklySummary();
  renderShoppingList();
  renderFamilySettings();
  
  // Sync and display the saved worry choice on startup
  const savedWorry = state.selectedWorry || "comida";
  
  // Start on view 'hoy'
  switchView('hoy');
  switchSubTab(savedWorry);
}

// -------------------------------------------------------------
// Storage & Persistence (Weekly key resets check)
// -------------------------------------------------------------
function getWeekKey() {
  const d = new Date();
  d.setHours(0,0,0,0);
  d.setDate(d.getDate() + 4 - (d.getDay()||7));
  const year = d.getFullYear();
  const week = Math.ceil((((d - new Date(year,0,1)) / 86400000) + 1)/7);
  return `${year}-W${week}`;
}

function saveStateToStorage() {
  const weekKey = getWeekKey();
  localStorage.setItem(`hogar-week-key`, weekKey);
  localStorage.setItem(`hogar-selectedWorry`, state.selectedWorry || "comida");
  localStorage.setItem(`hogar-menu`, JSON.stringify(state.menu));
  localStorage.setItem(`hogar-domestic`, JSON.stringify(state.domestic));
  localStorage.setItem(`hogar-checkedMeals-${weekKey}`, JSON.stringify(state.checkedMeals));
  localStorage.setItem(`hogar-checkedRoutines-${weekKey}`, JSON.stringify(state.checkedRoutines));
  localStorage.setItem(`hogar-checkedHotspots-${weekKey}`, JSON.stringify(state.checkedHotspots));
  localStorage.setItem(`hogar-checkedWeeklyZone-${weekKey}`, JSON.stringify(state.checkedWeeklyZone));
  localStorage.setItem(`hogar-checkedBlessing-${weekKey}`, JSON.stringify(state.checkedBlessing));
  localStorage.setItem(`hogar-shoppingPurchased-${weekKey}`, JSON.stringify(state.shoppingListPurchased));
}

function loadStateFromStorage() {
  const weekKey = getWeekKey();
  const storedWeek = localStorage.getItem(`hogar-week-key`);
  
  // Load selected worry
  const savedWorry = localStorage.getItem(`hogar-selectedWorry`);
  if (savedWorry) state.selectedWorry = savedWorry;
  
  // If we changed to a new week, reset checkboxes and purchased list
  if (storedWeek && storedWeek !== weekKey) {
    console.log("Nueva semana detectada. Restableciendo estados de tareas y lista de compra.");
    state.checkedMeals = {};
    state.checkedRoutines = {};
    state.checkedHotspots = {};
    state.checkedWeeklyZone = {};
    state.checkedBlessing = {};
    state.shoppingListPurchased = {};
    saveStateToStorage();
  } else {
    // Regular load
    const menuData = localStorage.getItem(`hogar-menu`);
    const domesticData = localStorage.getItem(`hogar-domestic`);
    const meals = localStorage.getItem(`hogar-checkedMeals-${weekKey}`);
    const routines = localStorage.getItem(`hogar-checkedRoutines-${weekKey}`);
    const hotspots = localStorage.getItem(`hogar-checkedHotspots-${weekKey}`);
    const weeklyZone = localStorage.getItem(`hogar-checkedWeeklyZone-${weekKey}`);
    const blessing = localStorage.getItem(`hogar-checkedBlessing-${weekKey}`);
    const shopping = localStorage.getItem(`hogar-shoppingPurchased-${weekKey}`);
    
    if (menuData) state.menu = JSON.parse(menuData);
    if (domesticData) {
      const parsed = JSON.parse(domesticData);
      // Migration logic for older versions (without tardeNoche or without concrete tasks)
      if (parsed.rutinaDiaria && (!parsed.rutinaDiaria.tardeNoche || !parsed.rutinaDiaria.mañana[0].tarea.includes("Zapatos"))) {
        console.log("Migrando estructura antigua al formato Mia Lady de tareas concretas...");
        parsed.rutinaDiaria = JSON.parse(JSON.stringify(DEFAULT_DOMESTIC.rutinaDiaria));
        parsed.bendicionSemanal = JSON.parse(JSON.stringify(DEFAULT_DOMESTIC.bendicionSemanal));
        parsed.zonasSemanales = JSON.parse(JSON.stringify(DEFAULT_DOMESTIC.zonasSemanales));
        // Save the migrated structure immediately
        localStorage.setItem(`hogar-domestic`, JSON.stringify(parsed));
      }
      state.domestic = parsed;
    }
    if (meals) state.checkedMeals = JSON.parse(meals);
    if (routines) state.checkedRoutines = JSON.parse(routines);
    if (hotspots) state.checkedHotspots = JSON.parse(hotspots);
    if (weeklyZone) state.checkedWeeklyZone = JSON.parse(weeklyZone);
    if (blessing) state.checkedBlessing = JSON.parse(blessing);
    if (shopping) state.shoppingListPurchased = JSON.parse(shopping);
  }
}

// -------------------------------------------------------------
// Navigation & Date Logic
// -------------------------------------------------------------
function detectCurrentDay() {
  const now = new Date();
  const dayIndex = now.getDay(); // 0 is Sunday, 1 is Monday...
  state.currentDay = DIAS_MAP[dayIndex];
}

function updateDateHeader() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  document.getElementById("current-date-badge").innerText = now.toLocaleDateString('es-ES', options);
}

function navigateDay(direction) {
  let idx = DIAS_SEMANA.indexOf(state.currentDay);
  idx = (idx + direction + 7) % 7;
  state.currentDay = DIAS_SEMANA[idx];
  
  // Update header text
  document.getElementById("selected-day-title").innerText = state.currentDay;
  
  renderHoyView();
}

function switchView(viewName, activeNavId) {
  // Hide all views
  document.querySelectorAll(".app-view").forEach(v => v.classList.remove("active"));
  
  // Show target
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.add("active");
  
  syncNavState(activeNavId || `nav-btn-${viewName}`);
  
  // Specific view actions
  if (viewName === "hoy") {
    document.getElementById("selected-day-title").innerText = state.currentDay;
    renderHoyView();
  } else if (viewName === "semana") {
    renderWeeklySummary();
  } else if (viewName === "compra") {
    renderShoppingList();
  } else if (viewName === "ajustes") {
    renderFamilySettings();
  }
}

function switchSubTab(subTabName) {
  // Hide all subviews
  document.querySelectorAll(".sub-view").forEach(s => s.classList.remove("active"));
  
  // Show target subview
  const target = document.getElementById(`subview-${subTabName}`);
  if (target) target.classList.add("active");
  
  // Sync the dropdown value
  const select = document.getElementById("select-preocupacion");
  if (select && select.value !== subTabName) {
    select.value = subTabName;
  }

  document.querySelectorAll(".focus-tab").forEach(btn => {
    const isActive = btn.dataset.subtab === subTabName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  
  // Save worry in state and localStorage
  state.selectedWorry = subTabName;
  saveStateToStorage();

  const activeView = document.querySelector(".app-main > .app-view.active");
  if (activeView && activeView.id === "view-hoy") {
    syncNavState(subTabName === "casa" ? "nav-btn-casa" : "nav-btn-hoy");
  }
}

function syncNavState(activeNavId) {
  document.querySelectorAll(".nav-item").forEach(n => {
    const isActive = n.id === activeNavId;
    n.classList.toggle("active", isActive);
    if (isActive) {
      n.setAttribute("aria-current", "page");
    } else {
      n.removeAttribute("aria-current");
    }
  });
}

function openSettingsModal() {
  document.getElementById("settings-modal").classList.add("active");
  syncNavState("nav-btn-ajustes");
}

function closeSettingsModal() {
  document.getElementById("settings-modal").classList.remove("active");
  const activeView = document.querySelector(".app-main > .app-view.active");
  if (activeView && activeView.id === "view-hoy" && state.selectedWorry === "casa") {
    syncNavState("nav-btn-casa");
  } else if (activeView) {
    syncNavState(`nav-btn-${activeView.id.replace("view-", "")}`);
  } else {
    syncNavState("nav-btn-hoy");
  }
}

// -------------------------------------------------------------
// Render: Hoy View (Meals + House/Orden)
// -------------------------------------------------------------
function renderHoyView() {
  const dayData = state.menu.dias.find(d => d.dia === state.currentDay);
  if (!dayData) return;
  
  // --- COMIDAS SUBVIEW ---
  renderMealCard("desayuno", dayData.desayuno);
  renderMealCard("comida", dayData.comida);
  renderMealCard("merienda", dayData.merienda);
  renderMealCard("cena", dayData.cena);

  // --- CASA Y ORDEN SUBVIEW ---
  // Zone Info
  const zoneInfo = state.domestic.zonasSemanales[state.currentDay];
  const zoneCard = document.querySelector(".zone-info-card");
  
  if (zoneInfo) {
    zoneCard.style.display = "block";
    document.getElementById("zone-title").innerText = zoneInfo.zona;
    const tasksUl = document.getElementById("zone-tasks");
    tasksUl.innerHTML = "";
    zoneInfo.tareas.forEach((t, i) => {
      const li = document.createElement("li");
      
      const checkKey = `${state.currentDay}-${i}`;
      const isChecked = state.checkedWeeklyZone[checkKey] || false;
      
      const label = document.createElement("label");
      label.className = "checkbox-item-row" + (isChecked ? " completed" : "");
      label.style.display = "flex";
      label.style.alignItems = "center";
      label.style.gap = "10px";
      label.style.cursor = "pointer";
      
      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = isChecked;
      chk.style.marginRight = "6px";
      chk.addEventListener("change", () => {
        state.checkedWeeklyZone[checkKey] = chk.checked;
        saveStateToStorage();
        label.classList.toggle("completed", chk.checked);
      });
      
      label.appendChild(chk);
      label.appendChild(document.createTextNode(t));
      li.appendChild(label);
      tasksUl.appendChild(li);
    });
  } else {
    zoneCard.style.display = "none";
  }

  // Saturday Blessing Card (only visible on Saturdays)
  renderBlessingCard();

  // Hot Spots (permanent in Casa view)
  const hotspotsGrid = document.getElementById("hotspots-grid");
  hotspotsGrid.innerHTML = "";
  state.domestic.puntosCalientes.forEach((hs, i) => {
    const key = `${state.currentDay}-${i}`;
    const isCleared = state.checkedHotspots[key] || false;
    
    const div = document.createElement("div");
    div.className = "hotspot-item" + (isCleared ? " cleared" : "");
    div.innerHTML = `
      <span class="hotspot-label">${hs}</span>
      <label class="custom-checkbox">
        <input type="checkbox" ${isCleared ? 'checked' : ''} id="hs-chk-${i}">
        <span class="checkmark"></span>
      </label>
    `;
    
    // Clicking card or checkbox toggles cleared
    div.addEventListener("click", (e) => {
      if (e.target.tagName !== "INPUT") {
        const input = div.querySelector("input");
        input.checked = !input.checked;
        triggerHotspotToggle(i, input.checked, div);
      }
    });
    
    // If they clicked checkbox directly
    div.querySelector("input").addEventListener("change", (e) => {
      triggerHotspotToggle(i, e.target.checked, div);
    });
    
    hotspotsGrid.appendChild(div);
  });

  // Daily Routines checklists
  renderRoutineList("mañana", document.getElementById("routine-list-morning"));
  renderRoutineList("tardeNoche", document.getElementById("routine-list-tardenoche"));
  
  // Render tomorrow's shopping list
  renderTomorrowShoppingList();
}

function triggerHotspotToggle(index, checked, el) {
  const key = `${state.currentDay}-${index}`;
  state.checkedHotspots[key] = checked;
  saveStateToStorage();
  el.classList.toggle("cleared", checked);
  if (checked) {
    showToast(`Punto caliente: ${state.domestic.puntosCalientes[index]} despejado.`);
  }
}

function renderMealCard(mealType, mealData) {
  const card = document.querySelector(`.meal-card[data-meal="${mealType}"]`);
  const chk = document.getElementById(`chk-${mealType}`);
  const title = document.getElementById(`meal-${mealType}-title`);
  const ingr = document.getElementById(`meal-${mealType}-ingr`);
  const acompBox = document.getElementById(`meal-${mealType}-acomp-box`);
  
  if (!mealData) {
    card.style.display = "none";
    return;
  }
  
  card.style.display = "block";
  title.innerText = mealData.nombre;
  
  // Format ingredients text
  if (mealData.ingredientes && mealData.ingredientes.length > 0) {
    const listText = mealData.ingredientes.map(i => i.item).join(", ");
    ingr.innerText = listText;
  } else {
    ingr.innerText = "";
  }
  
  // Acompañamiento
  if (mealData.acompañamiento) {
    acompBox.style.display = "block";
    const acompText = document.getElementById(`meal-${mealType}-acomp`);
    acompText.innerText = mealData.acompañamiento.tipo;
  } else if (acompBox) {
    acompBox.style.display = "none";
  }
  
  // Checked state
  const key = `${state.currentDay}-${mealType}`;
  const isChecked = state.checkedMeals[key] || false;
  chk.checked = isChecked;
  card.classList.toggle("completed", isChecked);
  
  // Event handlers
  // To avoid duplicate handlers we clone and replace check or card click
  const newChk = chk.cloneNode(true);
  chk.parentNode.replaceChild(newChk, chk);
  newChk.addEventListener("change", (e) => {
    state.checkedMeals[key] = e.target.checked;
    saveStateToStorage();
    card.classList.toggle("completed", e.target.checked);
  });
}

function renderBlessingCard() {
  const blessingCard = document.getElementById("saturday-blessing-card");
  if (state.currentDay === "sábado") {
    blessingCard.style.display = "block";
    const container = document.getElementById("blessing-tasks");
    container.innerHTML = "";
    
    state.domestic.bendicionSemanal.forEach((t, i) => {
      const key = `sabado-${i}`;
      const isChecked = state.checkedBlessing[key] || false;
      
      const row = document.createElement("div");
      row.className = "blessing-task-row" + (isChecked ? " completed" : "");
      
      // Determine actual person name for Adulto A / Adulto B
      let respName = t.respRol;
      if (t.respRol === "Adulto A") respName = state.domestic.adultoA;
      if (t.respRol === "Adulto B") respName = state.domestic.adultoB;
      
      row.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <label class="custom-checkbox" style="width:22px; height:22px;">
            <input type="checkbox" ${isChecked ? 'checked' : ''} id="bless-chk-${i}">
            <span class="checkmark" style="width:22px; height:22px; border-radius:6px;"></span>
          </label>
          <span class="blessing-task-text" style="${isChecked ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${t.tarea}</span>
        </div>
        <span class="blessing-task-resp">${respName}</span>
      `;
      
      // Handle change
      row.querySelector("input").addEventListener("change", (e) => {
        state.checkedBlessing[key] = e.target.checked;
        saveStateToStorage();
        row.classList.toggle("completed", e.target.checked);
        const textSpan = row.querySelector(".blessing-task-text");
        if (e.target.checked) {
          textSpan.style.textDecoration = "line-through";
          textSpan.style.color = "var(--text-muted)";
        } else {
          textSpan.style.textDecoration = "none";
          textSpan.style.color = "var(--text-primary)";
        }
      });
      
      container.appendChild(row);
    });
  } else {
    blessingCard.style.display = "none";
  }
}

function renderTomorrowShoppingList() {
  const tomorrowDayTitle = document.getElementById("tomorrow-day-title");
  const tomorrowListContainer = document.getElementById("tomorrow-shopping-list");
  
  if (!tomorrowDayTitle || !tomorrowListContainer) return;
  
  // 1. Calculate what tomorrow is
  const todayIdx = DIAS_SEMANA.indexOf(state.currentDay);
  const tomorrowDayName = DIAS_SEMANA[(todayIdx + 1) % 7];
  
  tomorrowDayTitle.innerText = tomorrowDayName;
  tomorrowListContainer.innerHTML = "";
  
  // 2. Fetch tomorrow's day menu
  const tomorrowMenu = state.menu.dias.find(d => d.dia === tomorrowDayName);
  if (!tomorrowMenu) return;
  
  // 3. Aggregate ingredients
  const groceries = {};
  const meals = [tomorrowMenu.desayuno, tomorrowMenu.comida, tomorrowMenu.merienda, tomorrowMenu.cena];
  
  meals.forEach(m => {
    if (!m) return;
    if (m.ingredientes) {
      m.ingredientes.forEach(i => addIngredientToList(groceries, i));
    }
    if (m.acompañamiento && m.acompañamiento.ingredientes) {
      m.acompañamiento.ingredientes.forEach(i => addIngredientToList(groceries, i));
    }
  });
  
  // 4. Render
  let hasItems = false;
  
  Object.keys(groceries).forEach(sec => {
    const items = groceries[sec];
    
    Object.keys(items).forEach(itemName => {
      hasItems = true;
      const data = items[itemName];
      const isPurchased = state.shoppingListPurchased[itemName] || false;
      
      const row = document.createElement("div");
      row.className = "compra-item-row" + (isPurchased ? " completed" : "");
      
      const scaledQty = Number((data.cantidad * state.menu.personasBase).toFixed(1));
      
      row.innerHTML = `
        <div class="compra-item-left">
          <label class="custom-checkbox" style="width:22px; height:22px;">
            <input type="checkbox" ${isPurchased ? 'checked' : ''}>
            <span class="checkmark" style="width:22px; height:22px; border-radius:6px;"></span>
          </label>
          <span class="compra-item-label">${itemName}</span>
        </div>
        <span class="compra-item-qty">${scaledQty} ${data.unidad}</span>
      `;
      
      // Tapping row toggles check
      row.addEventListener("click", (e) => {
        if (e.target.tagName !== "INPUT") {
          const input = row.querySelector("input");
          input.checked = !input.checked;
          togglePurchaseItem(itemName, input.checked, row);
          // Sync with weekly view if rendered
          renderShoppingList();
        }
      });
      
      row.querySelector("input").addEventListener("change", (e) => {
        togglePurchaseItem(itemName, e.target.checked, row);
        renderShoppingList();
      });
      
      tomorrowListContainer.appendChild(row);
    });
  });
  
  if (!hasItems) {
    tomorrowListContainer.innerHTML = "<p class='card-desc' style='font-style:italic;'>No hay ingredientes definidos para mañana.</p>";
  }
}

function renderRoutineList(blockName, containerEl) {
  containerEl.innerHTML = "";
  const routineTasks = state.domestic.rutinaDiaria[blockName];
  if (!routineTasks) return;
  
  routineTasks.forEach((t, i) => {
    const key = `${state.currentDay}-${blockName}-${i}`;
    const isChecked = state.checkedRoutines[key] || false;
    
    const div = document.createElement("div");
    div.className = "routine-item" + (isChecked ? " completed" : "");
    
    // Check if kids is in responsible for badge styling
    const showKidsBadge = t.responsable.toLowerCase().includes("niño") || t.responsable.toLowerCase().includes("toda");
    const kidsTagHtml = showKidsBadge ? `<span class="badge-kids">👦 Niños</span>` : "";
    
    let rightContent = "";
    if (t.duracionMin) {
      rightContent = `
        <button class="routine-btn-timer" onclick="event.stopPropagation(); triggerTaskTimer('${t.tarea}', ${t.duracionMin})">
          <svg viewBox="0 0 24 24" width="12" height="12" style="margin-right:2px;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" fill="currentColor"/></svg>
          ${t.duracionMin} min
        </button>
      `;
    }
    
    div.innerHTML = `
      <div class="routine-left">
        <label class="custom-checkbox" style="width:24px; height:24px;">
          <input type="checkbox" ${isChecked ? 'checked' : ''}>
          <span class="checkmark" style="width:24px; height:24px; border-radius:6px;"></span>
        </label>
        <div class="routine-text-container">
          <span class="routine-text">${t.tarea}</span>
          <span class="routine-desc">Por: ${t.responsable} ${kidsTagHtml}</span>
        </div>
      </div>
      <div class="routine-right">${rightContent}</div>
    `;
    
    // Clicking row toggles check
    div.addEventListener("click", (e) => {
      if (e.target.tagName !== "INPUT" && e.target.tagName !== "BUTTON" && !e.target.closest("button")) {
        const input = div.querySelector("input");
        input.checked = !input.checked;
        state.checkedRoutines[key] = input.checked;
        saveStateToStorage();
        div.classList.toggle("completed", input.checked);
      }
    });
    
    div.querySelector("input").addEventListener("change", (e) => {
      state.checkedRoutines[key] = e.target.checked;
      saveStateToStorage();
      div.classList.toggle("completed", e.target.checked);
    });
    
    containerEl.appendChild(div);
  });
}

// -------------------------------------------------------------
// Render: Weekly Summary Menu
// -------------------------------------------------------------
function renderWeeklySummary() {
  const container = document.getElementById("weekly-table-container");
  container.innerHTML = "";
  
  state.menu.dias.forEach(d => {
    const isToday = d.dia === state.currentDay;
    
    const card = document.createElement("div");
    card.className = "weekly-day-card" + (isToday ? " active-day-border" : "");
    if (isToday) {
      card.style.borderColor = "var(--primary)";
      card.style.boxShadow = "0 0 12px rgba(78, 140, 111, 0.2)";
    }
    
    card.innerHTML = `
      <div class="weekly-day-header">${d.dia} ${isToday ? '(Hoy)' : ''}</div>
      <div class="weekly-meals-row">
        <div class="weekly-meal-cell"><span>Des.</span>${d.desayuno.nombre}</div>
        <div class="weekly-meal-cell"><span>Com.</span>${d.comida.nombre}</div>
        <div class="weekly-meal-cell"><span>Mer.</span>${d.merienda.nombre}</div>
        <div class="weekly-meal-cell"><span>Cena.</span>${d.cena.nombre}</div>
      </div>
    `;
    
    // Jump to that day in "Hoy"
    card.addEventListener("click", () => {
      state.currentDay = d.dia;
      switchView("hoy");
    });
    
    container.appendChild(card);
  });
}

// -------------------------------------------------------------
// Render: Shopping List (Groceries Generator)
// -------------------------------------------------------------
function adjustComensales(amount) {
  let val = state.menu.personasBase + amount;
  if (val < 1) val = 1;
  state.menu.personasBase = val;
  document.getElementById("input-personas").value = val;
  saveStateToStorage();
  renderShoppingList();
}

function renderShoppingList() {
  document.getElementById("input-personas").value = state.menu.personasBase;
  
  const categoriesContainer = document.getElementById("compra-categorias");
  categoriesContainer.innerHTML = "";
  
  // 1. Generate aggregated list from master menu
  const groceries = {};
  
  state.menu.dias.forEach(d => {
    // Process Desayuno, Comida, Merienda, Cena
    const meals = [d.desayuno, d.comida, d.merienda, d.cena];
    meals.forEach(m => {
      if (!m) return;
      
      // Meal ingredients
      if (m.ingredientes) {
        m.ingredientes.forEach(i => addIngredientToList(groceries, i));
      }
      
      // Accompaniment ingredients
      if (m.acompañamiento && m.acompañamiento.ingredientes) {
        m.acompañamiento.ingredientes.forEach(i => addIngredientToList(groceries, i));
      }
    });
  });
  
  // Normalization logic: normalize names (group eggs, lettuce, etc.)
  // groceries has structure: { "seccion": { "item": { cantidad: X, unidad: Y } } }
  
  const sections = Object.keys(groceries).sort();
  let totalPending = 0;
  
  sections.forEach(sec => {
    const card = document.createElement("div");
    card.className = "compra-category-card";
    
    // Section Icon
    let secIcon = "🛒";
    if (sec.toLowerCase().includes("fresco")) secIcon = "🥩";
    if (sec.toLowerCase().includes("congelado")) secIcon = "❄️";
    if (sec.toLowerCase().includes("conserva")) secIcon = "🥫";
    if (sec.toLowerCase().includes("lácteo")) secIcon = "🥛";
    if (sec.toLowerCase().includes("despensa")) secIcon = "🍞";
    
    card.innerHTML = `
      <div class="compra-category-title">
        <span>${secIcon}</span> ${sec}
      </div>
      <div class="compra-items-list"></div>
    `;
    
    const itemsList = card.querySelector(".compra-items-list");
    const items = groceries[sec];
    
    Object.keys(items).sort().forEach(itemName => {
      const data = items[itemName];
      const isPurchased = state.shoppingListPurchased[itemName] || false;
      if (!isPurchased) totalPending++;
      
      const row = document.createElement("div");
      row.className = "compra-item-row" + (isPurchased ? " completed" : "");
      
      // Calculate amount adjusted for comensales (master default is for 1 person)
      // Note: in our default master menu, eggs and cans are already sized sensibly per meal,
      // but let's scale linearly by comensales scale (comensales / base_scale).
      // Let's assume standard recipe ingredients scale linearly by comensales.
      // (Default menu defined is calculated for 1 person as requested by note in section 4)
      const scaledQty = Number((data.cantidad * state.menu.personasBase).toFixed(1));
      
      row.innerHTML = `
        <div class="compra-item-left">
          <label class="custom-checkbox" style="width:22px; height:22px;">
            <input type="checkbox" ${isPurchased ? 'checked' : ''}>
            <span class="checkmark" style="width:22px; height:22px; border-radius:6px;"></span>
          </label>
          <span class="compra-item-label">${itemName}</span>
        </div>
        <span class="compra-item-qty">${scaledQty} ${data.unidad}</span>
      `;
      
      // Tapping row (except checkbox) checks it
      row.addEventListener("click", (e) => {
        if (e.target.tagName !== "INPUT") {
          const input = row.querySelector("input");
          input.checked = !input.checked;
          togglePurchaseItem(itemName, input.checked, row);
        }
      });
      
      row.querySelector("input").addEventListener("change", (e) => {
        togglePurchaseItem(itemName, e.target.checked, row);
      });
      
      itemsList.appendChild(row);
    });
    
    categoriesContainer.appendChild(card);
  });
  
  // Update nav badge count of pending items
  const badge = document.getElementById("compra-badge");
  if (badge) {
    if (totalPending > 0) {
      badge.innerText = totalPending;
      badge.style.display = "block";
    } else {
      badge.style.display = "none";
    }
  }
}

function addIngredientToList(list, ingr) {
  let sec = ingr.seccion || "otros";
  // Normalize section casing
  sec = sec.charAt(0).toUpperCase() + sec.slice(1);
  
  if (!list[sec]) list[sec] = {};
  
  // Normalise ingredient name (e.g. merge singular/plurals eggs->huevos)
  let name = ingr.item.toLowerCase().trim();
  if (name === "huevo" || name === "huevos") name = "huevos";
  if (name === "tomates" || name === "tomate") name = "tomates";
  if (name === "ensalada de bolsa" || name === "ensaladas de bolsa") name = "ensaladas de bolsa";
  if (name === "sardinas en conserva" || name === "sardina en conserva") name = "sardinas en conserva";
  if (name === "atún en conserva" || name === "atún en lata" || name === "atún") name = "atún en conserva";
  
  if (!list[sec][name]) {
    list[sec][name] = { cantidad: 0, unidad: ingr.unidad };
  }
  
  list[sec][name].cantidad += ingr.cantidad;
}

function togglePurchaseItem(name, purchased, el) {
  state.shoppingListPurchased[name] = purchased;
  saveStateToStorage();
  el.classList.toggle("completed", purchased);
  
  // Update badge count
  let totalPending = 0;
  document.querySelectorAll(".compra-item-row input[type='checkbox']").forEach(chk => {
    if (!chk.checked) totalPending++;
  });
  
  const badge = document.getElementById("compra-badge");
  if (totalPending > 0) {
    badge.innerText = totalPending;
    badge.style.display = "block";
  } else {
    badge.style.display = "none";
  }
}

// -------------------------------------------------------------
// Render: Family Settings & Configuration
// -------------------------------------------------------------
function renderFamilySettings() {
  document.getElementById("select-temporada").value = state.domestic.temporada;
  
  const listContainer = document.getElementById("family-list-container");
  listContainer.innerHTML = "";
  
  state.domestic.familia.forEach((m, idx) => {
    const row = document.createElement("div");
    row.className = "family-member-row";
    row.innerHTML = `
      <div class="member-info">
        <span class="member-name">${m.nombre}</span>
        <span class="member-meta">${m.rol.toUpperCase()} ${m.edad ? '• ' + m.edad + ' años' : ''}</span>
      </div>
      <div class="member-actions">
        <button class="btn-icon-only" onclick="openMemberModal(${idx})" aria-label="Editar">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/></svg>
        </button>
        <button class="btn-icon-only delete-btn" onclick="deleteFamilyMember(${idx})" aria-label="Eliminar">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>
        </button>
      </div>
    `;
    listContainer.appendChild(row);
  });
}

function populateSettingsSelects() {
  const selectA = document.getElementById("select-adulto-a");
  const selectB = document.getElementById("select-adulto-b");
  
  selectA.innerHTML = "";
  selectB.innerHTML = "";
  
  // Filter only adults
  const adults = state.domestic.familia.filter(m => m.rol === "adulto");
  adults.forEach(a => {
    const optA = document.createElement("option");
    optA.value = a.nombre;
    optA.innerText = a.nombre;
    optA.selected = state.domestic.adultoA === a.nombre;
    selectA.appendChild(optA);
    
    const optB = document.createElement("option");
    optB.value = a.nombre;
    optB.innerText = a.nombre;
    optB.selected = state.domestic.adultoB === a.nombre;
    selectB.appendChild(optB);
  });
}

// Member CRUD
function openMemberModal(idx = -1) {
  const modal = document.getElementById("modal-member");
  const form = document.getElementById("form-member");
  const modalTitle = document.getElementById("modal-title");
  
  form.reset();
  
  if (idx > -1) {
    modalTitle.innerText = "Editar Familiar";
    const member = state.domestic.familia[idx];
    document.getElementById("member-index").value = idx;
    document.getElementById("member-name").value = member.nombre;
    document.getElementById("member-age").value = member.edad || "";
    document.getElementById("member-role").value = member.rol;
  } else {
    modalTitle.innerText = "Añadir Familiar";
    document.getElementById("member-index").value = -1;
  }
  
  modal.classList.add("active");
}

function closeMemberModal() {
  document.getElementById("modal-member").classList.remove("active");
}

function handleMemberFormSubmit(e) {
  e.preventDefault();
  
  const idx = parseInt(document.getElementById("member-index").value);
  const name = document.getElementById("member-name").value.trim();
  const age = parseInt(document.getElementById("member-age").value) || null;
  const role = document.getElementById("member-role").value;
  
  if (!name) return;
  
  const memberData = { nombre: name, edad: age, rol: role };
  
  if (idx > -1) {
    state.domestic.familia[idx] = memberData;
    showToast(`Miembro ${name} modificado.`);
  } else {
    state.domestic.familia.push(memberData);
    showToast(`Miembro ${name} añadido.`);
  }
  
  saveStateToStorage();
  populateSettingsSelects();
  renderFamilySettings();
  closeMemberModal();
}

function deleteFamilyMember(idx) {
  const name = state.domestic.familia[idx].nombre;
  if (confirm(`¿Seguro que deseas eliminar a ${name}?`)) {
    state.domestic.familia.splice(idx, 1);
    saveStateToStorage();
    populateSettingsSelects();
    renderFamilySettings();
    showToast(`Miembro ${name} eliminado.`);
  }
}

// -------------------------------------------------------------
// Interactive Timer Engine (Synthesized alarms offline)
// -------------------------------------------------------------
let timerInterval = null;
let timerSecondsLeft = 0;
let timerIsPaused = false;
let timerCurrentTask = "";

function triggerTaskTimer(taskName, durationMin) {
  startTimer(taskName, durationMin);
}

function startTimer(taskName, durationMin) {
  // Clear any existing timer
  clearInterval(timerInterval);
  
  timerCurrentTask = taskName;
  timerSecondsLeft = durationMin * 60;
  timerIsPaused = false;
  
  // Show floating timer panel
  const timerPanel = document.getElementById("floating-timer");
  document.getElementById("timer-task-name").innerText = taskName;
  updateTimerDisplay();
  
  // Adjust play/pause SVGs
  document.getElementById("timer-svg-play").style.display = "none";
  document.getElementById("timer-svg-pause").style.display = "block";
  
  timerPanel.classList.remove("hide");
  
  // Setup event listeners once
  const toggleBtn = document.getElementById("timer-btn-toggle");
  const closeBtn = document.getElementById("timer-btn-close");
  
  // Clone to clean previous click listeners
  const newToggle = toggleBtn.cloneNode(true);
  toggleBtn.parentNode.replaceChild(newToggle, toggleBtn);
  newToggle.addEventListener("click", toggleTimer);
  
  const newClose = closeBtn.cloneNode(true);
  closeBtn.parentNode.replaceChild(newClose, closeBtn);
  newClose.addEventListener("click", stopTimerAndHide);
  
  // Start counting
  timerInterval = setInterval(tickTimer, 1000);
  
  showToast(`Temporizador iniciado para: ${taskName}`);
}

function toggleTimer() {
  timerIsPaused = !timerIsPaused;
  if (timerIsPaused) {
    document.getElementById("timer-svg-play").style.display = "block";
    document.getElementById("timer-svg-pause").style.display = "none";
    showToast("Temporizador pausado.");
  } else {
    document.getElementById("timer-svg-play").style.display = "none";
    document.getElementById("timer-svg-pause").style.display = "block";
    showToast("Temporizador reanudado.");
  }
}

function tickTimer() {
  if (timerIsPaused) return;
  
  timerSecondsLeft--;
  updateTimerDisplay();
  
  if (timerSecondsLeft <= 0) {
    clearInterval(timerInterval);
    triggerAlarm();
    stopTimerAndHide();
  }
}

function updateTimerDisplay() {
  const m = Math.floor(timerSecondsLeft / 60);
  const s = timerSecondsLeft % 60;
  document.getElementById("timer-time").innerText = 
    `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function stopTimerAndHide() {
  clearInterval(timerInterval);
  document.getElementById("floating-timer").classList.add("hide");
}

function triggerAlarm() {
  // Synthesize alarm sound using Web Audio API
  try {
    const playBeep = (freq, duration, delay) => {
      setTimeout(() => {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration - 0.05);
        
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration);
      }, delay);
    };

    // Play a dual-tone alarm pattern (beep-beep, beep-beep)
    playBeep(880, 0.3, 0);
    playBeep(880, 0.3, 400);
    playBeep(880, 0.3, 1000);
    playBeep(880, 0.3, 1400);
  } catch (e) {
    console.log("No se pudo reproducir alarma de audio.", e);
  }
  
  // Visual alert
  alert(`⌛ ¡Tiempo completado para la tarea: ${timerCurrentTask}!`);
}

// -------------------------------------------------------------
// UI Utilities
// -------------------------------------------------------------
function showToast(message) {
  // Simple elegant non-blocking notification
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerText = message;
  
  // Custom toast styling
  Object.assign(toast.style, {
    position: 'absolute',
    bottom: '80px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#222d28',
    color: '#f0f4f2',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    border: '1px solid rgba(78, 140, 111, 0.4)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
    zIndex: '1000',
    opacity: '0',
    transition: 'opacity 0.3s, transform 0.3s',
    pointerEvents: 'none'
  });
  
  document.querySelector(".app-container").appendChild(toast);
  
  // Trigger animations
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(-5px)';
  }, 10);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(5px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// -------------------------------------------------------------
// PWA Service Worker Registration
// -------------------------------------------------------------
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Service Worker registrado.', reg.scope))
      .catch(err => console.log('Error al registrar Service Worker: ', err));
  }
}
