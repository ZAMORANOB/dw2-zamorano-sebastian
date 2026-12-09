// Actividad 03 · DOM, eventos y formularios
// Las tarjetas se generan con JavaScript a partir del array de la Actividad 02.
// Todo el texto dinámico se inserta con textContent (nunca con innerHTML).

// Array de la Actividad 02: cada palabra tiene 6 propiedades.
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

// Referencias a los elementos del DOM.
const buscador = document.getElementById('buscador');
const formulario = document.getElementById('formulario');
const contenedor = document.getElementById('tarjetas');
const contador = document.getElementById('contador');
const resumen = document.getElementById('resumen-busqueda');
const mensajeFormulario = document.getElementById('mensaje-formulario');
const sinResultados = document.getElementById('sin-resultados');

// Copia del array original: las tarjetas nuevas se agregan a esta lista.
let tarjetas = [...PALABRAS];

// Quita tildes y mayúsculas para comparar mejor en el buscador.
const normalizar = (texto) =>
  texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Crea una tarjeta completa con createElement y textContent.
function crearTarjeta(datos) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'card';

  const superior = document.createElement('div');
  superior.className = 'card-top';

  const categoria = document.createElement('span');
  categoria.className = 'category';
  categoria.textContent = datos.categoria;

  const dificultad = document.createElement('span');
  dificultad.className = `difficulty ${normalizar(datos.dificultad)}`;
  dificultad.textContent = datos.dificultad;

  const titulo = document.createElement('h3');
  titulo.textContent = datos.palabra;

  const pista = document.createElement('p');
  pista.className = 'clue';
  pista.textContent = datos.pista;

  const pie = document.createElement('div');
  pie.className = 'card-foot';

  const puntos = document.createElement('span');
  puntos.className = 'points';
  puntos.textContent = `${datos.puntos} pts`;

  const id = document.createElement('span');
  id.textContent = `ID ${datos.id}`;

  superior.append(categoria, dificultad);
  pie.append(puntos, id);
  tarjeta.append(superior, titulo, pista, pie);

  return tarjeta;
}

// Dibuja la lista recibida dentro del contenedor.
function renderizar(lista = tarjetas) {
  const fragmento = document.createDocumentFragment();

  lista.forEach((datos) => fragmento.append(crearTarjeta(datos)));

  contenedor.replaceChildren(fragmento);
  sinResultados.hidden = lista.length > 0;
  contador.textContent = `${lista.length} de ${tarjetas.length} tarjetas`;
}

// Lee el buscador y filtra por palabra, categoría, pista o dificultad.
function filtrar() {
  const texto = buscador.value.trim();
  const clave = normalizar(texto);

  const lista = clave === ''
    ? tarjetas
    : tarjetas.filter((datos) =>
        [datos.palabra, datos.categoria, datos.pista, datos.dificultad]
          .some((campo) => normalizar(campo).includes(clave))
      );

  renderizar(lista);

  if (texto === '') {
    resumen.textContent = `Mostrando las ${tarjetas.length} tarjetas del array.`;
  } else {
    resumen.textContent = `Mostrando ${lista.length} de ${tarjetas.length} tarjetas para «${texto}».`;
  }

  sinResultados.textContent = `No hay tarjetas que coincidan con «${texto}».`;
}

// Muestra el mensaje del formulario con un color según el caso.
function mostrarMensaje(texto, tipo) {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.className = tipo ? `feedback ${tipo}` : 'feedback';
}

// Revisa los campos obligatorios y devuelve los que están vacíos.
function validarCampos() {
  const campos = [
    { id: 'palabra', nombre: 'palabra' },
    { id: 'categoria', nombre: 'categoría' },
    { id: 'pista', nombre: 'pista' },
    { id: 'dificultad', nombre: 'dificultad' },
    { id: 'puntos', nombre: 'puntos' },
  ];
  const faltantes = [];

  campos.forEach(({ id, nombre }) => {
    const campo = document.getElementById(id);
    const vacio = campo.value.trim() === '';
    campo.classList.toggle('invalid', vacio);
    if (vacio) faltantes.push(nombre);
  });

  const puntos = Number(document.getElementById('puntos').value);
  if (faltantes.length === 0 && (!Number.isFinite(puntos) || puntos <= 0)) {
    document.getElementById('puntos').classList.add('invalid');
    faltantes.push('puntos mayores que 0');
  }

  return faltantes;
}

// Evento input: filtra en tiempo real mientras se escribe.
buscador.addEventListener('input', filtrar);

// Al escribir en el formulario se limpia el error del campo tocado.
formulario.addEventListener('input', (evento) => {
  evento.target.classList.remove('invalid');
  if (mensajeFormulario.classList.contains('error')) mostrarMensaje('', '');
});

// Evento submit: valida, agrega la tarjeta y evita recargar la página.
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const faltantes = validarCampos();

  if (faltantes.length > 0) {
    mostrarMensaje(`Completa los campos vacíos: ${faltantes.join(', ')}.`, 'error');
    return;
  }

  const nueva = {
    id: Math.max(...tarjetas.map((dato) => dato.id), 0) + 1,
    palabra: document.getElementById('palabra').value.trim().toUpperCase(),
    categoria: document.getElementById('categoria').value.trim(),
    pista: document.getElementById('pista').value.trim(),
    dificultad: document.getElementById('dificultad').value,
    puntos: Number(document.getElementById('puntos').value),
  };

  tarjetas = [...tarjetas, nueva];
  formulario.reset();
  buscador.value = '';
  mostrarMensaje(`Tarjeta «${nueva.palabra}» agregada correctamente.`, 'ok');
  renderizar();
  resumen.textContent = `Mostrando las ${tarjetas.length} tarjetas del array.`;
  buscador.focus();
});

// Primer dibujo al cargar la página.
renderizar();
resumen.textContent = `Mostrando las ${tarjetas.length} tarjetas del array.`;
