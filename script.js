const btn = document.querySelector('button');
const bdy = document.querySelector('body');
const quoteText = document.getElementById('quote');

const colour = [
  "red", "blue", "green", "yellow", "orange",
  "purple", "pink", "brown", "black", "violet",
  "cyan", "magenta", "lime", "teal", "gold"
];

const emojis = ["😊", "🚀", "🌟", "🔥", "💡", "🎯", "🍀", "🎉", "❤️", "🤖"];

const quotes = [
  "Believe you can and you're halfway there.",
  "Do one thing every day that scares you.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "You miss 100% of the shots you don't take.",
  "Dream big and dare to fail.",
  "Stay hungry, stay foolish.",
  "Action is the foundational key to all success.",
  "What we think, we become.",
  "Everything you can imagine is real.",
  "Turn your wounds into wisdom."
];


bdy.style.backgroundColor = 'yellow';

btn.addEventListener('click', function() {
    const colourIndex = parseInt(Math.random() * colour.length);
    const emojisIndex = parseInt(Math.random() * emojis.length);

    bdy.style.backgroundColor = colour[colourIndex];
    btn.textContent = emojis[emojisIndex];     
    quoteText.textContent = quotes[emojisIndex]; 
});