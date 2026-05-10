const CONCERT_DATE = new Date("2027-01-28T21:00:00");

const songs = [
  {
    title: "Si Antes Te Hubiera Conocido",
    spotifyId: "6WatFBLVB0x077xWeoVc2k"
  },
  {
    title: "TQG",
    spotifyId: "0DWdj2oZMBFSzRsi2Cvfzf"
  },
  {
    title: "Provenza",
    spotifyId: "7dSZ6zGTQx66c2GF91xCrb"
  },
  {
    title: "Amargura",
    spotifyId: "505v13epFXodT9fVAJ6h8k"
  },
  {
    title: "Mientras Me Curo Del Cora",
    spotifyId: "6otePxalBK8AVa20xhZYVQ"
  },
  {
    title: "Mañana Será Bonito",
    spotifyId: "508QhA2SncMbh5CnuxD2n2"
  },
  {
    title: "LATINA FOREVA",
    spotifyId: "2KrQbq3aqGOFGnkTKnN2XA"
  },
  {
    title: "OKI DOKI",
    spotifyId: "601dhwn8qc31FrSlMu5wEf"
  },
  {
    title: "Ivonny Bonita",
    spotifyId: "6Sv0CzVqzydd7NYQgAG70c"
  },
  {
    title: "QLONA",
    spotifyId: "3XB5uhhlYSnkxpSihkNQwh"
  },
  {
    title: "Mi ex tenía razón",
    spotifyId: "54zcJnb3tp9c5OVKREZ1Is"
  },
  {
    title: "Papasito",
    spotifyId: "64zQbQTwu4ppBEfWyhst9t"
  },
  {
    title: "Coleccionando heridas",
    spotifyId: "3ddJ8Vbc5tYPxq5zKRVke6"
  },
  {
    title: "Verano Rosa",
    spotifyId: "0nafF9MxcXJBQWv3BTKtdF"
  },
  {
    title: "El barco",
    spotifyId: "0MT6qJd7wKlWjH7tP7oWHi"
  },
  {
    title: "Milagros",
    spotifyId: "1B1maIpcMpPDZ8GT0WHT0V"
  },
  {
    title: "+57",
    spotifyId: "3mg9jYNC1NihbthlglzrWP"
  },
  {
    title: "Se puso linda",
    spotifyId: "49wXSvowVsIi18Mh1xGlOt"
  },
  {
    title: "MAMIII",
    spotifyId: "1ri9ZUkBJVFUdgwzCnfcYs"
  },
  {
    title: "Cairo",
    spotifyId: "16dUQ4quIHDe4ZZ0wF1EMN"
  },
  {
    title: "200 Copas",
    spotifyId: "0aZnyTWJNgdzYoOiaW8HKG"
  },
  {
    title: "Tusa",
    spotifyId: "7k4t7uLgtOxPwTpFmtJNTY"
  },
  {
    title: "Un gatito me llamó",
    spotifyId: "01bd6lyQR2ZiicAifXtlr9"
  },
  {
    title: "Tropicoqueta",
    spotifyId: "3l8zyeHnG8u2q7H4FQyVtS"
  },
  {
    title: "Bandida Entrenada",
    spotifyId: "3o0nsMGWZMpp3GOEZkVuSR"
  },
  {
    title: "Viajando Por El Mundo",
    spotifyId: "4w6Wpq1KWk485krowaqUIV"
  },
  {
    title: "UNA NOCHE EN MEDELLÍN - REMIX",
    spotifyId: "0GJwUAlBMJTbY4VE7iE761"
  },
  {
    title: "MIENTRAS ME CURO DEL CORA",
    spotifyId: "6otePxalBK8AVa20xhZYVQ"
  },
  {
    title: "BICHOTA",
    spotifyId: "1WvrDdouh6C51In1SdATbq"
  },
  {
    title: "BESTIES",
    spotifyId: "7eTv2OTr3aY5iKtFdBusoA"
  },
];

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const messageElement = document.getElementById("message");
const songTitleElement = document.getElementById("song-title");
const spotifyPlayer = document.getElementById("spotify-player");

function updateCountdown() {
  const now = new Date();
  const difference = CONCERT_DATE - now;

  if (difference <= 0) {
    daysElement.textContent = "¡Hoy es el concierto!";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    messageElement.textContent = "Mamá, llegó el día de cantar Karol G a todo pulmón 💖✨";
    return;
  }

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysElement.textContent = `${days} días`;
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

function loadDailySong() {
  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const diff = today - startOfYear;
  const dayOfYear = Math.floor(diff / 86400000);

  const song = songs[dayOfYear % songs.length];

  songTitleElement.textContent = song.title;
  spotifyPlayer.src = `https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator`;
}

loadDailySong();
updateCountdown();
setInterval(updateCountdown, 1000);