// Referencias
// const toggle = document.
const toggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const modo = document.querySelector(".label-text");

// Colores de cada tema
const temaClaro = {
  '--color-fondo': '#8c8c8c',
  '--color-texto': '#000000',
  '--color-principal': '#3aff3a',
  '--color-secundario': '#27ba27'
};

const temaOscuro = {
  '--color-fondo': '#121212',
  '--color-texto': '#f4f4f4',
  '--color-principal': '#ff6600',
  '--color-secundario': '#ff8533',
  "--color-cir" : "#ffffff"
};

// Cambiar el tema al marcar el switch
toggle.addEventListener('change', (e) => {
  const tema = e.target.checked ? temaOscuro : temaClaro;
  for (const prop in tema) {
    root.style.setProperty(prop, tema[prop]);
  }
  modo.textContent = e.target.checked ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
});

// Ejemplo: botón para cambiar el color principal de forma dinámica
const btn = document.querySelector('.action-btn');
btn.addEventListener('click', () => {
  const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 80%, 50%)`;
  root.style.setProperty('--color-principal' , randomColor);
});

