   // ...
let iconos;
let selectors = [];

let paresTotales = 5; 
let paresEncontrados = 0;

const imagenesLetras = {
  "card1.png": "img/card1.png",
  "card2.png": "img/card2.png",
  "card3.png": "img/card3.png",
  "card4.png": "img/card4.png",
  "card5.png": "img/card5.png"
};


//IDENTIFICADOR TABLERO 
generarTablero();
   //imagenes de memorama Y CARGA DE TARJETAS ...
function cargarIconos() {
  iconos = [
    `<img src="img/card1.png">`,
    `<img src="img/card2.png">`,
    `<img src="img/card3.png">`,
    `<img src="img/card4.png">`,
    `<img src="img/card5.png">`,
  
  ];
}
//ESTRUCTURA LOGICA 
function generarTablero() {
  document.getElementById("mensajeVictoria").style.display = "none";
  paresEncontrados = 0;
  actualizarBarraProgreso();
  cargarIconos();
//IDENTIFICADOR 
  let tablero = document.getElementById("tablero");

  let tarjetas = [];
  let len = iconos.length * 2;
  //funcion
  for (let i = 0; i < len; i++) {
    tarjetas.push(`
        <div class="card-area" onclick="cardSelector(${i})">
            <div class="card" id="card${i}">
                <div class="face front" id="back${i}">
                ${iconos[0]}
                </div>
                <div class="face back"><img src="img/reverse.png"></div>
            </div>
        </div>
      `);
        //SI EL CONTADOR I NO ES MULTIPLO DE 2 ES DECIR QUE I ES IGUAL A 1 

        // UNO ES LA CANTIDAD DE ELEMENTOS QUE SE VA A ELIMINAR  APRTIR DE ESA POSICION
    if (i % 2 == 1) {
      iconos.splice(0, 1);
    }
  }  // SORT FUNCION QUE NOS AYUDA A QUE LAS TARJETAS SALGAN DE FORMA ALEATOREA 
  tarjetas.sort(() => Math.random() - 0.5);
  tablero.innerHTML = tarjetas.join("");

  // DESACTIVAR BOTON DE SIGUIENTE NIVEL
  const btnSiguiente = document.getElementById("btnSiguiente");
  btnSiguiente.disabled = true;
  btnSiguiente.classList.remove("activo");
}
// FUNCION PARA SELECCIONAR LAS CARTAS 
function cardSelector(i) {
  let card = document.getElementById("card" + i);
  if (card.style.transform != "rotateY(180deg)") {
    card.style.transform = "rotateY(180deg)";
    selectors.push(i);
  }
  if (selectors.length == 2) {
    desSelectors(selectors);
    selectors = [];
  }
}
//establece un temporizador que ejecuta una función o una porción de código después de que transcurre un tiempo establecido
//declara el documento buscado y lo selecciona para estraer la informacion 
function desSelectors(selectors) {
  setTimeout(() => {
    let back1 = document.getElementById("back" + selectors[0]);
    let back2 = document.getElementById("back" + selectors[1]);
//SI EL HTML DE LA CARTA TRASERA 1 CON EL HTML DE LA CARTA TRASERA 2 SON DIFERENTES SIGNIFICA QUE LAS CARTAS NO COINSIDEN, HAY QUE VOLTEARLAS A CERO GRADOS  
    if (back1.innerHTML != back2.innerHTML) {
      let c1 = document.getElementById("card" + selectors[0]);
      let c2 = document.getElementById("card" + selectors[1]);
      c1.style.transform = "rotateY(0deg)";
      c2.style.transform = "rotateY(0deg)";
  // SI COENCIDN VAN A DESAPARECER POR MEDIO DE OPACIDAD 
    } else {
      back1.style.opacity = 0.1;
      back2.style.opacity = 0.1;
        // EXTRAER SRC DEL IMG PARA SABER QUÉ LETRA ES
      const imgTag = back1.querySelector("img");
      const src = imgTag.getAttribute("src");
      const fileName = src.split("/").pop(); // e.g., card1.jpg

      mostrarImagenPar(fileName); // Mostrar imagen actual
      paresEncontrados++;
      actualizarBarraProgreso();

      revisarGanador();
    }


  }, 1000);
}

// REVISAR SI EL JUGADOR GANO

function revisarGanador(){
  const todas = document.querySelectorAll(".face.front");
  const encontradas = [...todas].filter(el => el.style.opacity == "0.1");

  if(encontradas.length === todas.length){
    setTimeout(() =>{
      document.getElementById("mensajeVictoria").style.display = "block";
      document.getElementById("imagenParContenedor").style.display = "none";

      const btnSiguiente = document.getElementById("btnSiguiente");
      btnSiguiente.disabled = false;
      btnSiguiente.classList.add("activo");
      desbloquearSiguienteNivel(1);
    }, 300);
  }
}

// MOSTRAR el mensaje cuando aciertas un par
function mostrarImagenPar(nombreCarta) {
  const contenedor = document.getElementById("imagenParContenedor");
  const imagen = document.getElementById("imagenParActual");

  imagen.src = imagenesLetras[nombreCarta];

  // Reinicia animación si ya estaba visible
  contenedor.classList.remove("mostrar");
  void contenedor.offsetWidth; //truco para reiniciar animación
  contenedor.classList.add("mostrar");
}

// OCULTAR el mensaje cuando haces clic en el botón "Continuar"
function cerrarMensajePar() {
  const contenedor = document.getElementById("imagenParContenedor");
  contenedor.classList.remove("mostrar");

  setTimeout(() => {
    contenedor.style.display = "none";
  }, 400); // espera a que termine la animación
  revisarGanador();
}

 // FUNCIONES BARRA DE PROGRESO
function actualizarBarraProgreso() {
  let porcentaje = (paresEncontrados / paresTotales) * 100;
  document.getElementById('barraProgreso').style.width = porcentaje + '%';
}

 // FUNCIONES DE BOTONES INFERIORES

function reiniciarNivel() {
  generarTablero();

  // Ocultar la imagen
  const contenedor = document.getElementById("imagenParContenedor");
  contenedor.style.display = "none";
}

function siguienteNivel() {
  // Obtener progreso actual
  let progresoActual = parseInt(localStorage.getItem('nivelDesbloqueado')) || 1;

  // Desbloquear el siguiente nivel
  if (progresoActual < 5) {
    localStorage.setItem('nivelDesbloqueado', (progresoActual + 1).toString());
  }

  // Redirigir al siguiente nivel
  if (progresoActual === 1) {
    window.location.href = "abecedario.html";
  } else if (progresoActual === 2) {
    window.location.href = "colores.html";  // por ejemplo
  } else {
    alert("¡Nivel siguiente aún no implementado!");
  }
}
