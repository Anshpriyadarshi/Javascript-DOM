let quotes = [
    {
        quote: "Knowledge is power.",
        author: "Francis Bacon"
    },
    {
        quote: "The unexamined life is not worth living.",
        author: "Socrates"
    },
    {
        quote: "I think, therefore I am.",
        author: "René Descartes"
    },
    {
        quote: "Time is money.",
        author: "Benjamin Franklin"
    },
    {
        quote: "To be, or not to be.",
        author: "William Shakespeare"
    }
];

let quote = document.getElementById("quote");
let author = document.getElementById("author");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

    let random = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[random].quote;
    author.innerHTML = quotes[random].author;

});