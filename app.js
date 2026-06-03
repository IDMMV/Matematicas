// app.js - Motor lógico del Sistema de Control de Fórmulas y Quizzes
let formulasFiltradas = [];
let quizActual = [];
let qIdx = 0;
let qPts = 0;
let qRespondida = false;

// Cargar fórmulas de la categoría seleccionada
function cargarCategoria(catId) {
  formulasFiltradas = window.FORMULAS_DB.filter(f => f.categoria === catId);
  document.getElementById('workspaceZone').classList.remove('hidden');
  document.getElementById('workspaceZone').style.display = 'block';
  
  // Cambiar título del contenedor de trabajo
  const nombres = {
    'educacion-financiera': 'Educación Financiera',
    'algebra': 'Álgebra',
    'geometria': 'Geometría y Medición',
    'numeros': 'Números y Operadores',
    'analisis-datos': 'Análisis de Datos',
    'probabilidad': 'Probabilidad'
  };
  document.getElementById('workspaceTitle').textContent = `Módulo: ${nombres[catId] || 'Fórmulas'}`;
  
  renderizarListaFormulas(formulasFiltradas);
  
  // Auto-seleccionar la primera fórmula si existe para cargar video y quiz inicial
  if (formulasFiltradas.length > 0) {
    seleccionarFormula(formulasFiltradas[0].id);
  }
}

// Pintar tarjetas de fórmulas en la columna izquierda
function renderizarListaFormulas(lista) {
  const container = document.getElementById('formulaListContainer');
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:var(--muted); padding:20px;">No se encontraron resultados para la búsqueda.</p>`;
    return;
  }

  container.innerHTML = lista.map(f => `
    <div class="formula-item-card" onclick="seleccionarFormula('${f.id}')">
      <h4>${f.nombre} <span style="font-size:11px; background:#cbd5e0; padding:2px 6px; border-radius:4px; float:right; color:#4a5568">${f.nivel}</span></h4>
      <p style="font-size:13px; color:#4a5568; margin-bottom:5px;">${f.desc}</p>
      <div class="display-formula">${f.formula}</div>
      <div class="display-atajo">💡 Atajo Mental: ${f.atajo}</div>
    </div>
  `).join('');
}

// Al seleccionar una fórmula, se actualiza el reproductor de video y se reinicia el Quiz
function seleccionarFormula(fId) {
  const f = window.FORMULAS_DB.find(form => form.id === fId);
  if (!f) return;

  // Actualizar Video desde base de datos
  document.getElementById('videoPlayer').src = f.videoUrl;

  // Inicializar o rellenar banco de preguntas para garantizar las 20 solicitadas
  // Si tu base de datos tiene menos de 20 por el momento, el sistema clona dinámicamente para pruebas sin romperse
  quizActual = [...f.quiz];
  while (quizActual.length < 20 && f.quiz.length > 0) {
    quizActual = quizActual.concat(f.quiz.map(q => ({ ...q, clon: true })));
  }
  // Cortar exactamente en 20 preguntas fijas
  quizActual = quizActual.slice(0, 20);

  // Reiniciar variables del Quiz
  qIdx = 0;
  qPts = 0;
  document.getElementById('quizBox').classList.remove('hidden');
  renderizarPregunta();
}

// Renderizar pregunta del Quiz actual
function renderizarPregunta() {
  qRespondida = false;
  document.getElementById('btnNextQuestion').classList.add('hidden');
  document.getElementById('quizFeedback').style.display = 'none';
  
  const qData = quizActual[qIdx];
  document.getElementById('quizProgress').textContent = `Pregunta ${qIdx + 1} de 20`;
  document.getElementById('quizScore').textContent = `⭐ ${qPts} pts`;
  document.getElementById('quizQuestion').textContent = qData.q;

  const letras = ['A', 'B', 'C', 'D'];
  document.getElementById('quizOptions').innerHTML = qData.opts.map((o, i) => `
    <button class="opt-btn" onclick="evaluarRespuesta(${i}, this)">
      <span style="font-weight:900; color:var(--primary); margin-right:8px;">${letras[i]})</span> ${o}
    </button>
  `).join('');
}

// Evaluar la opción presionada por el usuario
function evaluarRespuesta(optIdx, btnEl) {
  if (qRespondida) return;
  qRespondida = true;

  const qData = quizActual[qIdx];
  const botones = document.querySelectorAll('#quizOptions .opt-btn');
  
  botones.forEach((b, i) => {
    b.disabled = true;
    if (i === qData.ok) b.classList.add('correct');
  });

  const fb = document.getElementById('quizFeedback');
  fb.style.display = 'block';

  if (optIdx === qData.ok) {
    qPts += 10;
    fb.className = 'quiz-fb';
    fb.innerHTML = `<span style="color:#2f855a">✅ ¡Correcto! +10 puntos.</span><br><span style="color:#4a5568; font-weight:normal">${qData.exp}</span>`;
  } else {
    if (optIdx !== -1) btnEl.classList.add('wrong');
    fb.innerHTML = `<span style="color:#c53030">❌ Incorrecto.</span><br><span style="color:#4a5568; font-weight:normal">${qData.exp}</span>`;
  }

  document.getElementById('quizScore').textContent = `⭐ ${qPts} pts`;
  document.getElementById('btnNextQuestion').classList.remove('hidden');
}

function siguientePregunta() {
  qIdx++;
  if (qIdx < 20) {
    renderizarPregunta();
  } else {
    // Fin del Quiz de 20 preguntas
    document.getElementById('quizQuestion').textContent = "¡Quiz Completado con Éxito! 🎉";
    document.getElementById('quizOptions').innerHTML = `
      <div style="text-align:center; padding:15px; background:white; border-radius:8px; border:1px solid #cbd5e0;">
        <p style="font-size:18px; font-weight:bold; color:var(--primary-dark);">Puntaje Final: ${qPts} / 200 puntos</p>
        <p style="font-size:14px; color:#718096; margin-top:5px;">Dominas el módulo analizado.</p>
      </div>
    `;
    document.getElementById('quizFeedback').style.display = 'none';
    document.getElementById('btnNextQuestion').classList.add('hidden');
  }
}

// Buscador predictivo global sin tildes ni mayúsculas
function ejecutarBusquedaGlobal() {
  const query = document.getElementById('mainSearch').value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  
  if (query === "") {
    if (formulasFiltradas.length > 0) renderizarListaFormulas(formulasFiltradas);
    return;
  }

  const encontradas = window.FORMULAS_DB.filter(f => {
    const nombre = f.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const formula = f.formula.toLowerCase();
    const atajo = f.atajo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const desc = f.desc.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    return nombre.includes(query) || formula.includes(query) || atajo.includes(query) || desc.includes(query);
  });

  // Si encuentra algo en la búsqueda global, fuerza la visualización del panel
  document.getElementById('workspaceZone').classList.remove('hidden');
  document.getElementById('workspaceZone').style.display = 'block';
  renderizarListaFormulas(encontradas);
}