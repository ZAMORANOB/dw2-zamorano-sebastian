// Actividad 04 · Consumo de API con Axios
// Se obtienen los usuarios con axios.get dentro de una función async.
// Mientras llega la respuesta se muestra "Cargando..." y los errores se
// atrapan con try/catch para mostrarlos en pantalla.

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Referencias a los elementos del DOM.
const contenedor = document.getElementById('tarjetas');
const estado = document.getElementById('estado');
const contador = document.getElementById('contador');
const reintentar = document.getElementById('reintentar');

// Devuelve las iniciales del nombre para el avatar (Ej. "Leanne Graham" → "LG").
const iniciales = (nombre) =>
  nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();

// Muestra el texto de estado y cambia su color según el caso.
function mostrarEstado(texto, tipo) {
  estado.textContent = texto;
  estado.className = `status ${tipo}`;
}

// Crea una tarjeta con el nombre, el email y la ciudad del usuario.
function crearTarjeta(usuario, indice) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'card';

  const superior = document.createElement('div');
  superior.className = 'card-top';

  const avatar = document.createElement('span');
  avatar.className = 'avatar';
  avatar.textContent = iniciales(usuario.name);
  avatar.setAttribute('aria-hidden', 'true');

  const numero = document.createElement('span');
  numero.className = 'num';
  numero.textContent = `Usuario ${String(indice + 1).padStart(2, '0')}`;

  const nombre = document.createElement('h3');
  nombre.textContent = usuario.name;

  const email = document.createElement('a');
  email.className = 'email';
  email.href = `mailto:${usuario.email}`;
  email.textContent = usuario.email;

  const ciudad = document.createElement('p');
  ciudad.className = 'city';
  ciudad.textContent = usuario.address.city;

  superior.append(avatar, numero);
  tarjeta.append(superior, nombre, email, ciudad);

  return tarjeta;
}

// Pinta la lista completa de usuarios en el contenedor.
function renderizar(usuarios) {
  const fragmento = document.createDocumentFragment();

  usuarios.forEach((usuario, indice) => {
    fragmento.append(crearTarjeta(usuario, indice));
  });

  contenedor.replaceChildren(fragmento);
}

// Función principal: pide los datos a la API y controla carga y errores.
async function cargarUsuarios() {
  mostrarEstado('Cargando...', 'loading');
  contador.textContent = '0 usuarios';
  reintentar.hidden = true;
  contenedor.replaceChildren();

  try {
    // Axios devuelve la respuesta completa; los usuarios están en data.
    const respuesta = await axios.get(API_URL);
    const usuarios = respuesta.data;

    renderizar(usuarios);
    contador.textContent = `${usuarios.length} usuarios`;
    mostrarEstado(`Listo: ${usuarios.length} usuarios cargados correctamente.`, 'ok');
  } catch (error) {
    // Si la petición falla, se muestra un mensaje visible y se ofrece reintentar.
    mostrarEstado(
      'No se pudieron cargar los usuarios. Revisa tu conexión e inténtalo de nuevo.',
      'error'
    );
    reintentar.hidden = false;
    console.error('Error al consumir la API:', error);
  }
}

// El botón vuelve a ejecutar la petición sin recargar la página.
reintentar.addEventListener('click', cargarUsuarios);

// Primer llamado al abrir la página.
cargarUsuarios();
