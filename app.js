// app.js - Motor lógico del Sistema de Control de Fórmulas y Quizzes de 20 Preguntas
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
  
  // Selección automática de la primera fórmula para cargar su multimedia
  if (formulasFiltradas.length > 0) {
    seleccionarFormula(formulasFiltradas[0].id);
  }
}

// Pintar tarjetas de fórmulas en la columna izquierda
function renderizarListaFormulas(lista) {
  const container = document.getElementById('formulaListContainer');
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#718096; padding:20px;">No se encontraron resultados para la búsqueda.</p>`;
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

// Actualizar video e inicializar Quiz de 20 preguntas fijas al seleccionar una fórmula
function seleccionarFormula(fId) {
  const f = window.FORMULAS_DB.find(form => form.id === fId);
  if (!f) return;

  // Actualizar Video
  document.getElementById('videoPlayer').src = f.videoUrl;

  // Construir el Quiz de 20 preguntas
  quizActual = [...f.quiz];
  // Si la base de datos temporal tiene menos de 20, se auto-rellena para evitar cierres inesperados de la app
  while (quizActual.length < 20 && f.quiz.length > 0) {
    quizActual = quizActual.concat(f.quiz.map(q => ({ ...q, clon: true })));
  }
  quizActual = quizActual.slice(0, 20); // Fijar límite en 20

  // Reiniciar Quiz
  qIdx = 0;
  qPts = 0;
  document.getElementById('quizBox').classList.remove('hidden');
  renderizarPregunta();
}

// Renderizar pregunta actual del Quiz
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

// Evaluar respuesta seleccionada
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
    fb.innerHTML = `<span style="color:#2f855a">✅ ¡Correcto! +10 puntos.</span><br><span style="color:#4a5568; font-weight:normal; font-size:13px;">${qData.exp}</span>`;
  } else {
    if (optIdx !== -1) btnEl.classList.add('wrong');
    fb.innerHTML = `<span style="color:#c53030">❌ Incorrecto.</span><br><span style="color:#4a5568; font-weight:normal; font-size:13px;">${qData.exp}</span>`;
  }

  document.getElementById('quizScore').textContent = `⭐ ${qPts} pts`;
  document.getElementById('btnNextQuestion').classList.remove('hidden');
}

// Avanzar en el Quiz secuencial
function siguientePregunta() {
  qIdx++;
  if (qIdx < 20) {
    renderizarPregunta();
  } else {
    // Pantalla de cierre al completar las 20 preguntas
    document.getElementById('quizQuestion').textContent = "¡Quiz de 20 preguntas Completado! 🎉";
    document.getElementById('quizOptions').innerHTML = `
      <div style="text-align:center; padding:15px; background:white; border-radius:8px; border:1px solid #cbd5e0;">
        <p style="font-size:18px; font-weight:bold; color:var(--primary-dark);">Puntaje Final: ${qPts} / 200 puntos</p>
        <p style="font-size:14px; color:#718096; margin-top:5px;">¡Sigue así, estás dominando la materia!</p>
      </div>
    `;
    document.getElementById('quizFeedback').style.display = 'none';
    document.getElementById('btnNextQuestion').classList.add('hidden');
  }
}

// Motor de búsqueda predictivo (Normalizado sin tildes ni mayúsculas)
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

  document.getElementById('workspaceZone').classList.remove('hidden');
  document.getElementById('workspaceZone').style.display = 'block';
  renderizarListaFormulas(encontradas);
}
