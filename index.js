let homeCounter = 0;
let guestCounter = 0;

function homePlus1() {
    homeCounter += 1;
    document.getElementById("home-counter").textContent = homeCounter;
    console.log(homeCounter)
}
function homePlus2() {
    homeCounter += 2;
    document.getElementById("home-counter").textContent = homeCounter;
    console.log(homeCounter)
}
function homePlus3() {
    homeCounter += 3;
    document.getElementById("home-counter").textContent = homeCounter;
    console.log(homeCounter)
}

//Guest section starts from here

function guestPlus1() {
    guestCounter += 1;
    document.getElementById("guest-counter").textContent = guestCounter;
    console.log(guestCounter)
}

function guestPlus2() {
    guestCounter += 2;
    document.getElementById("guest-counter").textContent = guestCounter;
    console.log(guestCounter)
}

function guestPlus3() {
    guestCounter += 3;
    document.getElementById("guest-counter").textContent = guestCounter;
    console.log(guestCounter)
}



