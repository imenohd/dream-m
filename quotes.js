const quotes = [

{
text:"Believe in your dreams—they were given to you for a reason.",
author:"Unknown"
},

{
text:"Dreams don't work unless you do.",
author:"John C. Maxwell"
},

{
text:"Stars can't shine without darkness.",
author:"Unknown"
},

{
text:"Never stop dreaming.",
author:"Unknown"
},

{
text:"The best way to make your dreams come true is to wake up and chase them.",
author:"Paul Valéry"
},

{
text:"Your dreams are your wings.",
author:"Unknown"
}

];

const button = document.getElementById("newQuote");

button.addEventListener("click",()=>{

const cards=document.querySelectorAll(".quote-card");

const random=quotes[Math.floor(Math.random()*quotes.length)];

cards[0].querySelector(".quote").textContent=random.text;

cards[0].querySelector("h3").textContent="— "+random.author;

});