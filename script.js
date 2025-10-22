// script.js - interactividad para la página estática
document.addEventListener('DOMContentLoaded', ()=> {
  // entry animations
  const els = document.querySelectorAll('[data-anim]');
  els.forEach((el,i)=>{
    setTimeout(()=> el.classList.add('in'), 120 * i);
  });

  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Shuffle memes (swap captions and images randomly)
  const captions = [
    'Cuando te dicen que vas a ser miembro de mesa y lo primero que traes es comida 🍕😹',
    'Capacitación: "Es muy fácil" — La mesa a las 7am: 🤔☕',
    'Si me ponen de presidente: Traigo música y orden — responsabilidad + flow',
    'Hora 3pm — acta lista, solo queda firmar 😴✍️',
    'Entrenamiento ONPE: roleplay mode ON ✅'
  ];

  const memeGrid = document.getElementById('memeGrid');
  document.getElementById('shuffleMemes').addEventListener('click', ()=>{
    const cards = memeGrid.querySelectorAll('.meme-card p');
    cards.forEach(c=>{
      c.textContent = captions[Math.floor(Math.random()*captions.length)];
    });
    const btn = document.getElementById('shuffleMemes');
    btn.textContent = 'Actualizado ✓';
    setTimeout(()=> btn.textContent = 'Actualizar memes', 1200);
  });

  // Download ZIP
  document.getElementById('downloadZip').addEventListener('click', ()=>{
    window.location.href = 'miembro_de_mesa_moderno.zip';
  });
});
