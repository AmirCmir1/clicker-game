const clickCount = document.getElementById("click-count");
const clickButton = document.getElementById("click-button");
const upgrade1Button = document.getElementById("upgrade-1");
const upgrade2Button = document.getElementById("upgrade-2");
let upgrade1Cost = 100;
let upgrade2Cost = 200;
let upgrade1 = 0;
let upgrade2 = 1;
let clicks = 0;

function displayClicks() {
  clickCount.textContent = `Clicks: ${clicks}`;
}
function updateClicks() {
  clicks += (1 + upgrade1) * upgrade2;
  displayClicks();
}
function buyUpgrade1() {
  if (clicks >= upgrade1Cost) {
    upgrade1 += 1;
    clicks -= upgrade1Cost;
    upgrade1Cost += 100;
    upgrade1Button.textContent = `Buy Upgrade 1 for ${upgrade1Cost} (Increments the amount you get from one click.)`
    displayClicks();
  }
}
function buyUpgrade2() {
  if (clicks >= upgrade2Cost) {
    upgrade2 *= 2;
    clicks -= upgrade2Cost;
    upgrade2Cost *= 4;
    upgrade2Button.textContent = `Buy Upgrade 2 for ${upgrade2Cost} (Doubles the amount you get from one click, doubling again every upgrade.)`
    displayClicks();
  }
}

clickButton.addEventListener("click", updateClicks);
upgrade1Button.addEventListener("click", buyUpgrade1);
upgrade2Button.addEventListener("click", buyUpgrade2);