const provincias = {
  "Buenos Aires": "La Plata",
  "Catamarca": "San Fernando del Valle de Catamarca",
  "Chaco": "Resistencia",
  "Chubut": "Rawson",
  "Córdoba": "Córdoba",
  "Corrientes": "Corrientes",
  "Entre Ríos": "Paraná",
  "Formosa": "Formosa",
  "Jujuy": "San Salvador de Jujuy",
  "La Pampa": "Santa Rosa",
  "La Rioja": "La Rioja",
  "Mendoza": "Mendoza",
  "Misiones": "Posadas",
  "Neuquén": "Neuquén",
  "Río Negro": "Viedma",
  "Salta": "Salta",
  "San Juan": "San Juan",
  "San Luis": "San Luis",
  "Santa Cruz": "Río Gallegos",
  "Santa Fe": "Santa Fe",
  "Santiago del Estero": "Santiago del Estero",
  "Tierra del Fuego": "Ushuaia",
  "Tucumán": "San Miguel de Tucumán",
  "CABA": "Buenos Aires"
};

function mostrarSeccion(id) {
  document.querySelectorAll('.seccion').forEach(sec => sec.classList.add('oculto'));
  document.getElementById(id).classList.remove('oculto');
}

function mostrarInfo(provincia, capital) {
  document.getElementById('info-provincia').textContent = `📍 ${provincia} - Capital: ${capital}`;
}

function leerTexto(texto) {
  const speech = new SpeechSynthesisUtterance(texto);
  speech.lang = 'es-AR';
  window.speechSynthesis.speak(speech);
}

window.onload = () => {
  const lista = document.getElementById('lista-provincias');
  for (const [prov, cap] of Object.entries(provincias)) {
    const li = document.createElement('li');
    li.textContent = `📌 ${prov} → ${cap}`;
    lista.appendChild(li);
  }
};
