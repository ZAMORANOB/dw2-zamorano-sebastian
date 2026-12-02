# Actividad 01 · JavaScript moderno ES6+

**Estudiante:** Zamorano Sebastian
**Repositorio:** https://github.com/ZAMORANOB/dw2-zamorano-sebastian

## Checklist
- [x] Repositorio público dw2-apellido-nombre
- [x] const / let
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## Código principal
```js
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
```

## Captura
![Captura de la consola con los resultados](https://raw.githubusercontent.com/ZAMORANOB/dw2-zamorano-sebastian/main/A01_Zamorano_Sebastian/captura-consola.png)

## Explicación (3 a 5 líneas)
Mi código declara constantes y una variable `let` que se reasigna, desestructura los datos del estudiante y usa dos arrow functions para saludar y calcular el promedio.
Con template literals construyo mensajes legibles y con spread combino dos arreglos de temas sin mutar los originales.
Todo se imprime en la consola con `console.log`, que es lo que pide la actividad.
Aprendí a escribir código más corto y claro, y a reutilizar funciones en lugar de repetir texto.
