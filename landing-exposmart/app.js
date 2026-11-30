const choices = [...document.querySelectorAll('.choice')];
const message = document.querySelector('#message');
const status = document.querySelector('#voice-status');
const speak = document.querySelector('#speak');
let current = choices[0].dataset.message;
choices.forEach(button => button.addEventListener('click', () => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  choices.forEach(item => { item.classList.toggle('selected', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  current = button.dataset.message; message.textContent = current; status.textContent = '';
}));
if (!('speechSynthesis' in window)) {
  speak.disabled = true;
  status.textContent = 'Este navegador no permite reproducir voz. Puedes explorar los mensajes escritos.';
} else {
  speak.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current);
    const voice = window.speechSynthesis.getVoices().find(v => v.lang.startsWith('es'));
    utterance.lang = 'es-CL'; utterance.rate = 0.9;
    if (voice) utterance.voice = voice;
    utterance.onstart = () => { status.textContent = 'Reproduciendo el mensaje…'; };
    utterance.onend = () => { status.textContent = 'Puedes elegir otro pictograma.'; };
    utterance.onerror = event => { if (!['interrupted','canceled'].includes(event.error)) status.textContent = 'No se pudo reproducir la voz. El mensaje sigue disponible en pantalla.'; };
    window.speechSynthesis.speak(utterance);
  });
}
