// Actividad 01 · JavaScript moderno ES6+

// 1. const / let
const universidad = 'UPDS';
const materia = 'Diseño Web II';
let semestre = 6;
semestre += 1; // let sí permite reasignar

// 2. Destructuring de un objeto
const estudiante = {
  apellido: 'Zamorano',
  nombre: 'Sebastián',
  notas: [85, 92],
};
const { apellido, nombre, notas } = estudiante;

// 3. Arrow functions
const saludar = (nombreCompleto) =>
  `Hola ${nombreCompleto}, bienvenido a ${materia} 🎉`;

const promedio = (...notas) =>
  notas.reduce((total, nota) => total + nota, 0) / notas.length;

// 4. Spread para unir dos arrays
const conceptosBasicos = ['const/let', 'arrow functions'];
const conceptosExtra = ['template literals', 'destructuring', 'spread'];
const temas = [...conceptosBasicos, ...conceptosExtra];

// 5. Template literals + console.log
console.log(saludar(`${nombre} ${apellido}`));
console.log(`Estudiante: ${nombre} ${apellido} | Universidad: ${universidad} | Semestre: ${semestre}`);
console.log(`Notas: ${notas.join(', ')} | Promedio: ${promedio(...notas)}`);
console.log(`Temas vistos (${temas.length}): ${temas.join(', ')}`);
console.log(`Resultado: ${promedio(...notas) >= 51 ? 'Aprobado ✅' : 'Reprobado ❌'}`);
