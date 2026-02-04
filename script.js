const herName = "Swati";

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const gif = document.getElementById("gif");
const buttons = document.getElementById("buttons");
const heartsContainer = document.querySelector(".hearts");

let noCount = 0;
let noScale = 1;

const customNoMessages = [
  `${herName}… that hurts 😢`,
  `Oof. Right in the heart 💔`,
  `Yake, En Kammi aagide nange 🥲`,
  `Please reconsider, I’m adorable 😔`,
  `Irodu onde heartu, Adannu break madbeda 😭`,
  `Okay now I’m actually sad…`
];

const sadGifs = Array.from({ length: 12 }, (_, i) => `gifs/sad${i + 1}.gif`);
const happyGifs = Array.from({ length: 4 }, (_, i) => `gifs/happy${i + 1}.gif`);

const randomFrom = arr => arr[Math.floor(Math.random() * arr.length)];

noBtn.addEventListener("click", () => {
  gif.style.display = "block";
  gif.src = randomFrom(sadGifs);

  if (noCount < customNoMessages.length) {
    message.innerText = customNoMessages[noCount];
  } else {
    const extraL = "a".repeat(noCount - customNoMessages.length + 1);
    message.innerText = `Are Ya${extraL}r.. 😐`;
  }

  noScale = Math.max(0.25, noScale - 0.1);
  noBtn.style.transform = `scale(${noScale})`;
  noBtn.style.opacity = noScale;

  noCount++;
});

yesBtn.addEventListener("click", () => {
  gif.style.display = "block";
  gif.src = randomFrom(happyGifs);

  message.innerHTML = `
    😳❤️ ${herName}…<br><br>
    You just made my heart do a backflip.<br>
    Best Valentine ever 💕
    Love You! 😘
  `;

  buttons.style.display = "none";
  createHearts();
});

function createHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 250);
}
