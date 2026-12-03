let clicks = 0; 
let count = document.getElementById("clicks");
function displayClicks(){
  count.innerHTML = clicks;
}
function clickButton(){
  clicks += 1;
  displayClicks()
}
