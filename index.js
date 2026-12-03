let clicks = 0; 
let count = document.getElementById("clicks");
let button = document.getElementById("click-button");
function displayClicks(){
  count.innerHTML = "Clicks: " + clicks;
}
function updateClicks(){
  clicks += 1;
  displayClicks()
}
button.addEventListener("click", updateClicks);
