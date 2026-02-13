const quotes = [
  "Believe in yourself",
  "Practice makes perfect",
  "Never give up",
  "Learning never stops",
  "Small steps lead to big success",
  "Be yourself; everyone else is already taken",
  "Nothing is impossible. The word itself says ‘I’m possible!",
  "Be the change you wish to see in the world."

];

const quoteText = document.getElementById("quote");
const button = document.getElementById("btn");

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

button.addEventListener("click", showQuote);



 
