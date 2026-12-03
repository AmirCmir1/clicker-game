let clickCount = document.getElementById("clicks");
let clickButton = document.getElementById("click-button");
let upgrade1Button = document.getElementById("upgrade-1");
let upgrade2Button = document.getElementById("upgrade-2");
let upgrade1Cost = 100;
let upgrade2Cost = 200;
let upgrade1 = 0;
let upgrade2 = 1;
let clicks = 0;
let clickGain = (1 + upgrade1) * upgrade2;

function displayClicks() {
  clickCount.innerHTML = `Clicks: ${clicks}`;
}
function updateClicks() {
  clicks += clickCount;
  displayClicks();
}
function upgrade1() {
  if (clicks >= upgrade1Cost) {
    upgrade1++;
    clicks -= upgrade1Cost;
    upgrade1Cost += 100;
    upgrade1Button.innerHTML = `Buy Upgrade 1 for ${upgrade1Cost} (Increments the amount you get from one click)`
  }
}
function upgrade2() {
  if (clicks >= upgrade2Cost) {
    upgrade2++;
    clicks -= upgrade1Cost;
    upgrade1Cost *= 4;
    upgrade2Button.innerHTML = `Buy Upgrade 2 for ${upgrade2Cost} (Doubles the amount you get from one click)`
  }
}

clickButton.addEventListener("click", updateClicks);
upgrade1Button.addEventListener("click", upgrade1);
upgrade2Button.addEventListener("click", upgrade2);
