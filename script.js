// Vidéo d'ouverture : bouton pause / lecture
const ouverture = document.getElementById('ouverture');
const pause = document.getElementById('pause');
const trace = pause.querySelector('path');
function majPause() {
  const arret = ouverture.paused;
  trace.setAttribute('d', arret ? 'M0 0L14 8L0 16Z' : 'M0 0H5V16H0ZM9 0H14V16H9Z');
  pause.setAttribute('aria-label', arret ? "Lire l'animation" : "Mettre l'animation en pause");
}
ouverture.addEventListener('play', majPause);
ouverture.addEventListener('pause', majPause);
pause.addEventListener('click', () => ouverture.paused ? ouverture.play().catch(() => {}) : ouverture.pause());
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ouverture.removeAttribute('autoplay'); ouverture.pause(); }
majPause();

// Portfolio : un clic sur un nom change la vidéo
const lecteur = document.getElementById('lecteur');
const noms = document.querySelectorAll('#noms button');
noms.forEach((bouton) => bouton.addEventListener('click', () => {
  noms.forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  const v = bouton.dataset.video;
  lecteur.poster = `${v}.jpg`;
  lecteur.src = `${v}.mp4`;
  lecteur.setAttribute('aria-label', `Vidéo ${bouton.textContent}`);
  lecteur.play().catch(() => {});
}));

// Contact : prépare un e-mail dans la messagerie du visiteur
document.getElementById('formulaire').addEventListener('submit', (e) => {
  e.preventDefault();
  const nom = document.getElementById('nom').value.trim();
  const projet = document.getElementById('projet').value.trim();
  location.href = 'mailto:kickdesignstudio.co@gmail.com?subject=' + encodeURIComponent('Projet de ' + nom) +
    '&body=' + encodeURIComponent(projet + '\r\n\r\n' + nom);
});
