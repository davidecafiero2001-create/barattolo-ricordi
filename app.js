// 1. IMPOSTA QUI LA VOSTRA DATA (Formato: "AAAA-MM-GG")
const DATA_INIZIO = "2026-08-21";

// 2. INSERISCI QUI LE VOSTRE CANZONI (mettile nella cartella audio/)
const playlist = [
  "audio/Apocalypse - Cigarettes After Sex.mp3",
  "audio/canzone2.mp3",
  "audio/canzone3.mp3"
];

// 3. I VOSTRI RICORDI
const ricordi = [
  {
    testo: "La prima volta che siamo usciti insieme che ci siamo persi ma alla fine abbiamo trovato il posto migliore della serata.",
    data: "21 agosto 2026, Roma",
    foto: "img/1000091681.jpg" 
  },
  {
    testo: "Amo il modo in cui ti brillano gli occhi quando parli di qualcosa che ti appassiona.",
    data: "Sempre",
    foto: "img/Screenshot 2026-12-18 135107.png"
  },
  {
    testo: "Maturare è capire che nessuno di noi è facile da amare. Conta chi è disposto a restare impegnato a capirti e vuole davvero crescere con te.",
    data: "Sempre",
    foto: "img/Screenshot 2026-12-18 135925.png"
  },
  {
    testo: "Per te vivrei",
    data: "Sempre",
    foto: "img/Screenshot 2026-12-18 135957.png"
  },
  {
    testo: "Non sono il tuo primo bacio, abbraccio o ti amo, ma voglio essere il tuo ultimo tutto.",
    data: "Sempre",
    foto: "img/1000078202.jpg"
  },
  {
    testo: "Averti incontrato è stato il modo in cui la vita mi ha detto 'Meriti qualcuno che ti ami davvero.'",
    data: "17 agosto 2026, Cannole",
    foto: "img/1000091683.jpg"
  },
  {
    testo: "Se è facile non sarà straordinario. Se è straordinario non sarà facile. Ma se è vero, ne varrà sempre la pena.",
    data: "Sempre per sempre",
    foto: "img/Screenshot 2026-12-18 135709.png"
  },
  {
    testo: "Hai l'anima che io vorrei avere, e il cuore che io vorrei amare.",
    data: "sempre",
    foto: "img/1000086034.jpg"
  },
  {
    testo: "",
    data: "",
    foto: "img/Screenshot 2026-12-18 135754.png"
  },
  {
    testo: "Leo & Scorpio",
    data: "",
    foto: "img/Screenshot 2026-12-18 135628.png"
  },
  {
    testo: "Ti amo più di ieri e meno di domani.",
    data: "Sempre",
    foto: "img/Screenshot 2026-12-18 140112.png"
  },
  {
    testo: "Soli, assieme",
    data: "",
    foto: "img/Screenshot 2026-12-18 145133.png"
  }
];

// --- CALCOLO GIORNI INSIEME ---
function aggiornaContatore() {
  const inizio = new Date(DATA_INIZIO);
  const oggi = new Date();
  const differenzaTempo = oggi - inizio;
  const giorni = Math.floor(differenzaTempo / (1000 * 60 * 60 * 24));
  document.getElementById("days-count").textContent = giorni >= 0 ? giorni : 0;
}
aggiornaContatore();

// --- GESTIONE PLAYLIST MUSICALE ---
const musicBtn = document.getElementById("music-btn");
const nextSongBtn = document.getElementById("next-song-btn");
const musicStatus = document.getElementById("music-status");
const bgMusic = document.getElementById("bg-music");

let indiceCanzone = 0;
let isPlaying = false;

bgMusic.src = playlist[indiceCanzone];

function caricaESuona(indice) {
  indiceCanzone = indice % playlist.length;
  bgMusic.src = playlist[indiceCanzone];
  bgMusic.play()
    .then(() => {
      isPlaying = true;
      musicStatus.textContent = `Pausa (${indiceCanzone + 1}/${playlist.length})`;
    })
    .catch(err => console.log("Riproduzione bloccata:", err));
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicStatus.textContent = "Play";
  } else {
    caricaESuona(indiceCanzone);
  }
});

nextSongBtn.addEventListener("click", () => {
  caricaESuona(indiceCanzone + 1);
});

bgMusic.addEventListener("ended", () => {
  caricaESuona(indiceCanzone + 1);
});

// --- PIOGGIA DI CUORI ---
function lanciaCuori() {
  const container = document.getElementById("hearts-container");
  const icone = ["❤️", "💖", "✨", "💕", "🌸"];

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("floating-heart");
      heart.textContent = icone[Math.floor(Math.random() * icone.length)];
      heart.style.left = Math.random() * 95 + "vw";
      heart.style.animationDuration = (Math.random() * 1.5 + 2) + "s";
      
      container.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 3500);
    }, i * 80);
  }
}

// --- PESCA RICORDO ---
let disponibili = [...ricordi];
const btn = document.getElementById("draw-btn");
const card = document.getElementById("memory-card");
const textEl = document.getElementById("memory-text");
const dateEl = document.getElementById("memory-date");
const imgEl = document.getElementById("memory-img");

btn.addEventListener("click", () => {
  if (disponibili.length === 0) {
    disponibili = [...ricordi];
  }

  const randomIndex = Math.floor(Math.random() * disponibili.length);
  const scelto = disponibili.splice(randomIndex, 1)[0];

  lanciaCuori();
  card.classList.add("fade");

  setTimeout(() => {
    textEl.textContent = scelto.testo;
    dateEl.textContent = scelto.data;

    if (scelto.foto) {
      imgEl.src = scelto.foto;
      imgEl.classList.remove("hidden");
    } else {
      imgEl.classList.add("hidden");
    }

    card.classList.remove("fade");
  }, 250);
});
