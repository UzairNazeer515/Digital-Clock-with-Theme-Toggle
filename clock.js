

function UpdateClock() {
 const now = new Date();
 let hours = now.getHours();
 let minut = now.getMinutes();
 let second= now.getSeconds();

 hours=hours.toString().padStart(2,"0");
 minut= minut.toString().padStart(2, "0");
 second= second.toString().padStart(2, "0");


 const timeString= `${hours}:${minut}:${second}`;
 document.getElementById("clock").textContent= timeString;
}
UpdateClock();
setInterval(UpdateClock);

const img = document.querySelector("img");
const body= document.querySelector("body");

img.addEventListener("click", function(){
  body.classList.toggle("active");
});