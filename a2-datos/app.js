// Actividad 02 · Objetos, arrays y JSON
// Juego: Ahorcado para completar la palabra.
// Las vidas y el progreso se guardan en localStorage.

// Array de 10 objetos; cada palabra tiene 6 propiedades.
const PALABRAS = [
  { id: 1, palabra: 'JAVASCRIPT', categoria: 'Programación',
    pista: 'Lenguaje que da vida a la web', dificultad: 'Fácil', puntos: 10 },
  { id: 2, palabra: 'HTML', categoria: 'Maquetación',
    pista: 'Estructura las páginas web', dificultad: 'Fácil', puntos: 8 },
  { id: 3, palabra: 'CSS', categoria: 'Diseño',
    pista: 'Da color y estilo a la página', dificultad: 'Fácil', puntos: 8 },
  { id: 4, palabra: 'NAVEGADOR', categoria: 'Web',
    pista: 'Programa para abrir páginas web', dificultad: 'Fácil', puntos: 10 },
  { id: 5, palabra: 'SERVIDOR', categoria: 'Redes',
    pista: 'Entrega los archivos al navegador', dificultad: 'Media', puntos: 12 },
  { id: 6, palabra: 'INTERNET', categoria: 'Redes',
    pista: 'Conecta computadoras en todo el mundo', dificultad: 'Fácil', puntos: 8 },
  { id: 7, palabra: 'ALGORITMO', categoria: 'Programación',
    pista: 'Serie de pasos para resolver algo', dificultad: 'Media', puntos: 12 },
  { id: 8, palabra: 'TECLADO', categoria: 'Hardware',
    pista: 'Sirve para escribir', dificultad: 'Fácil', puntos: 8 },
  { id: 9, palabra: 'PANTALLA', categoria: 'Hardware',
    pista: 'Muestra la imagen del equipo', dificultad: 'Fácil', puntos: 8 },
  { id: 10, palabra: 'CONTRASEÑA', categoria: 'Seguridad',
    pista: 'Protege el acceso a una cuenta', dificultad: 'Media', puntos: 10 },
];

const STORAGE_KEY = 'dw2_a2_ahorcado_v1';
const VIDAS_INICIALES = 6;
const ABECEDARIO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

let estado = cargarEstado() || crearEstadoInicial();

// ------------------------------------------------------------
// Estado y persistencia
// ------------------------------------------------------------
function crearEstadoInicial() {
  return {
    vidas: VIDAS_INICIALES,
    palabraId: PALABRAS[0].id,
    letrasUsadas: [],
    completadas: [],
    puntaje: 0,
    mensaje: 'Elige una letra para empezar.',
    estadoJuego: 'jugando',
  };
}

// Lee el estado guardado y lo convierte de JSON a objeto.
function cargarEstado() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) return null;
    const datos = JSON.parse(guardado);
    if (!datos || typeof datos.vidas !== 'number' || !Array.isArray(datos.letrasUsadas)) return null;
    return datos;
  } catch (error) {
    console.warn('No se pudo leer localStorage:', error);
    return null;
  }
}

// Guarda el estado como texto JSON en localStorage.
function guardarEstado() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

// ------------------------------------------------------------
// Lógica del juego
// ------------------------------------------------------------
function palabraActual() {
  return PALABRAS.find((p) => p.id === estado.palabraId) || PALABRAS[0];
}

function palabraDescubierta() {
  return palabraActual().palabra
    .split('')
    .every((letra) => letra === ' ' || estado.letrasUsadas.includes(letra));
}

function siguientePalabra() {
  // filter: palabras que todavía no fueron completadas.
  const pendientes = PALABRAS.filter((p) => !estado.completadas.includes(p.id));

  if (pendientes.length === 0) {
    estado.estadoJuego = 'completado';
    estado.mensaje = '¡Completaste todas las palabras!';
    return;
  }

  estado.palabraId = pendientes[0].id;
  estado.letrasUsadas = [];
  estado.estadoJuego = 'jugando';
  estado.mensaje = '¡Nueva palabra! Sigue adivinando.';
}

function jugarLetra(letra) {
  if (estado.estadoJuego !== 'jugando' || estado.letrasUsadas.includes(letra)) return;

  const palabra = palabraActual();
  estado.letrasUsadas.push(letra);

  if (palabra.palabra.includes(letra)) {
    estado.mensaje = `¡Bien! La letra ${letra} está en la palabra.`;
  } else {
    estado.vidas -= 1;
    estado.mensaje = `Ups, la letra ${letra} no está. Pierdes una vida.`;
  }

  if (estado.vidas <= 0) {
    estado.vidas = 0;
    estado.estadoJuego = 'perdido';
    estado.mensaje = `Sin vidas. La palabra era ${palabra.palabra}. Borra la caché para reiniciar.`;
  } else if (palabraDescubierta()) {
    estado.puntaje += palabra.puntos;
    if (!estado.completadas.includes(palabra.id)) estado.completadas.push(palabra.id);
    estado.mensaje = `¡Correcto! Ganaste ${palabra.puntos} puntos.`;
    guardarEstado();
    render();
    setTimeout(() => {
      siguientePalabra();
      guardarEstado();
      render();
    }, 1300);
    return;
  }

  guardarEstado();
  render();
}

// ------------------------------------------------------------
// Dibujo de la interfaz
// ------------------------------------------------------------
function render() {
  const palabra = palabraActual();
  const totalPuntos = PALABRAS.reduce((total, p) => total + p.puntos, 0);
  const puntosPendientes = PALABRAS
    .filter((p) => !estado.completadas.includes(p.id))
    .reduce((total, p) => total + p.puntos, 0);

  document.getElementById('categoria').textContent = palabra.categoria;
  document.getElementById('pista').textContent = `Pista: ${palabra.pista}`;
  document.getElementById('mensaje').textContent = estado.mensaje;
  document.getElementById('vidas').textContent = `${estado.vidas} / ${VIDAS_INICIALES}`;
  document.getElementById('puntaje').textContent = `${estado.puntaje} / ${totalPuntos}`;
  document.getElementById('completadas').textContent =
    `${estado.completadas.length} / ${PALABRAS.length}`;
  document.getElementById('pendientes').textContent = `${puntosPendientes} pts en juego`;

  // map: un corazón por cada vida disponible.
  document.getElementById('corazones').innerHTML = Array.from({ length: VIDAS_INICIALES }, (_, i) =>
    `<span class="heart ${i < estado.vidas ? '' : 'lost'}">♥</span>`
  ).join('');

  // map: convierte cada letra en una ficha visible u oculta.
  document.getElementById('palabra').innerHTML = palabra.palabra
    .split('')
    .map((letra) => {
      if (letra === ' ') return '<span class="letter space"></span>';
      const visible = estado.letrasUsadas.includes(letra) || estado.estadoJuego === 'perdido';
      return `<span class="letter ${visible ? 'revealed' : ''}">${visible ? letra : ''}</span>`;
    })
    .join('');

  // map: genera el teclado y pinta los aciertos y errores.
  document.getElementById('teclado').innerHTML = ABECEDARIO.map((letra) => {
    const usada = estado.letrasUsadas.includes(letra);
    const acierto = usada && palabra.palabra.includes(letra);
    const clase = usada ? (acierto ? 'key correct' : 'key wrong') : 'key';
    const deshabilitada = usada || estado.estadoJuego !== 'jugando';
    return `<button class="${clase}" data-letra="${letra}" ` +
      `${deshabilitada ? 'disabled' : ''}>${letra}</button>`;
  }).join('');

  document.querySelectorAll('.key').forEach((boton) => {
    boton.addEventListener('click', () => jugarLetra(boton.dataset.letra));
  });

  const etiquetas = {
    jugando: 'Partida en curso',
    perdido: 'Partida perdida',
    completado: '¡Juego completado!',
  };
  const pill = document.getElementById('estado');
  pill.textContent = etiquetas[estado.estadoJuego] || 'Partida en curso';
  pill.className = `pill ${estado.estadoJuego}`;
}

// ------------------------------------------------------------
// Inicio
// ------------------------------------------------------------
function iniciar() {
  if (estado.estadoJuego === 'jugando' && estado.letrasUsadas.length > 0 && palabraDescubierta()) {
    const palabra = palabraActual();
    if (!estado.completadas.includes(palabra.id)) {
      estado.puntaje += palabra.puntos;
      estado.completadas.push(palabra.id);
    }
    siguientePalabra();
    guardarEstado();
  }
  render();
}

iniciar();
