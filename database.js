// database.js - Base de Datos de Fórmulas Corregida con Videos Educativos Reales
const FORMULAS_DB = [
  {
    id: "f1",
    categoria: "educacion-financiera",
    nivel: "Secundaria",
    nombre: "Interés Simple Mensual",
    formula: "I = (C · r · t) / 1200",
    atajo: "Regla del 72: Divide 72 entre la tasa para saber cuándo se duplica tu capital.",
    desc: "Calcula la ganancia de un capital con tasa anual en un tiempo determinado en meses.",
    videoUrl: "https://www.youtube.com/embed/S_vLp_C6r94", // Video real educativo sobre Interés Simple
    quiz: [
      { q: "¿Qué significa la 'C' en la fórmula de interés simple?", opts: ["Capital", "Costo", "Cantidad", "Crecimiento"], ok: 0, exp: "La C representa el Capital inicial invertido o prestado." },
      { q: "Si el tiempo está en días, ¿entre cuánto se divide?", opts: ["1200", "36000", "360", "100"], ok: 1, exp: "Para tiempo en días se divide entre 36,000 considerando el año comercial." }
    ]
  },
  {
    id: "f2",
    categoria: "algebra",
    nivel: "Secundaria",
    nombre: "Binomio al Cuadrado",
    formula: "(a ± b)² = a² ± 2ab + b²",
    atajo: "El del medio siempre es el doble del primero por el segundo. ¡No te lo comas!",
    desc: "Producto notable fundamental para expandir expresiones algebraicas al cuadrado.",
    videoUrl: "https://www.youtube.com/embed/ApeS9_EAs9A", // Video real educativo sobre Binomio al Cuadrado
    quiz: [
      { q: "Desarrolla (x + 3)². ¿Cuál es el término central?", opts: ["3x", "6x", "9x", "x²"], ok: 1, exp: "El término central es 2 · x · 3 = 6x." }
    ]
  },
  {
    id: "f3",
    categoria: "geometria",
    nivel: "Primaria",
    nombre: "Área del Triángulo",
    formula: "A = (b × h) / 2",
    atajo: "Piensa en la mitad de un rectángulo. Siempre divide entre 2.",
    desc: "El área de cualquier triángulo equivale a la mitad de la superficie de un rectángulo de igual base y altura.",
    videoUrl: "https://www.youtube.com/embed/z04JgAU_j_0", // Video real animado infantil sobre el Área del Triángulo
    quiz: [
      { q: "Si un triángulo tiene base 10 cm y altura 6 cm, ¿cuál es su área?", opts: ["60 cm²", "30 cm²", "20 cm²", "15 cm²"], ok: 1, exp: "A = (10 × 6) / 2 = 30 cm²." }
    ]
  },
  {
    id: "f4",
    categoria: "numeros",
    nivel: "Primaria",
    nombre: "Porcentajes Reversibles",
    formula: "x% de y = y% de x",
    atajo: "Calcular el 8% de 50 es difícil. ¡Calcula el 50% de 8 que es 4! Sale al toque.",
    desc: "Propiedad conmutativa del porcentaje que facilita el cálculo mental rápido.",
    videoUrl: "https://www.youtube.com/embed/RE3XoD-B020", // Video real educativo sobre trucos de Porcentajes
    quiz: [
      { q: "¿Cuánto es el 16% de 50 usando el atajo reversible?", opts: ["16", "50", "8", "4"], ok: 2, exp: "El 16% de 50 es igual al 50% de 16, lo cual es 8." }
    ]
  },
  {
    id: "f5",
    categoria: "analisis-datos",
    nivel: "Secundaria",
    nombre: "Media Aritmética (Promedio)",
    formula: "x̄ = (∑ xᵢ) / n",
    atajo: "Suma todo y divide entre la cantidad de elementos. Es el punto de equilibrio.",
    desc: "Valor promedio de un conjunto de datos numéricos cuantitativos.",
    videoUrl: "https://www.youtube.com/embed/0XzDaTlZ-6U", // Video real educativo sobre Media, Mediana y Moda
    quiz: [
      { q: "¿Cuál es la media de los datos: 10, 12, 14?", opts: ["10", "12", "14", "36"], ok: 1, exp: "Media = (10 + 12 + 14) / 3 = 36 / 3 = 12." }
    ]
  },
  {
    id: "f6",
    categoria: "probabilidad",
    nivel: "Secundaria",
    nombre: "Regla de Laplace",
    formula: "P(A) = Casos Favorables / Casos Totales",
    atajo: "Fracción simple: lo que quieres que salga arriba, el total de opciones abajo.",
    desc: "Define la probabilidad de un suceso en un espacio muestral equiprobable.",
    videoUrl: "https://www.youtube.com/embed/WeeEE8N1aqM", // Video real animado infantil sobre Probabilidades
    quiz: [
      { q: "Al lanzar un dado común, ¿cuál es la probabilidad de obtener un número par?", opts: ["1/6", "1/2", "3/6", "B y C son correctas"], ok: 3, exp: "Hay 3 casos favorables (2,4,6) de 6 totales, lo que simplifica a 1/2." }
    ]
  }
];

window.FORMULAS_DB = FORMULAS_DB;
