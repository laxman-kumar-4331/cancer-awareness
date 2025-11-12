const quotes = document.getElementById("quote"); 
const btn = document.getElementById("new-quote");

const apiUrl = "https://api.realinspire.live/v1/quotes/random";

async function generateQuotes() {
  
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();   
    quotes.innerHTML = `${data[0].content} <br>– ${data[0].author}`;
  } 
  catch (error) {
    quotes.innerHTML = "⚠️ Failed to load quote. Please try again.";
  } 
}

btn.addEventListener("click", generateQuotes);


generateQuotes();
