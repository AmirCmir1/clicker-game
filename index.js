let clicks = 0; 
let count = document.getElementById("clicks");
function displayClicks(){
  count.innerHTML = clicks;
}
function click(){
  clicks += 1;
  displayClicks()
}
