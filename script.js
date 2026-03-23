let bankroll = 5000;
let startBankroll = 5000;
let chip = 15;
let point = null;
let bets = {};
let history = [];

function update() {
    document.getElementById("bankroll").innerText = bankroll;
    document.getElementById("point").innerText = point ? point : "None";
    document.getElementById("profit").innerText = bankroll - startBankroll;
    document.getElementById("rollHistory").innerText = history.join(" ");
}

function selectChip(value) {
    chip = value;
}

function placeBet(type) {

    if (bankroll < chip) return;

    bankroll -= chip;

    if (!bets[type]) bets[type] = 0;
    bets[type] += chip;

    update();
}

function payout(number, bet) {

    const odds = {
        2:6,
        12:6,
        3:3,
        11:3,
        4:1.8,
        10:1.8,
        5:1.4,
        9:1.4,
        6:1.166,
        8:1.166
    };

    return bet * odds[number];
}

function rollDice() {

    let d1 = Math.floor(Math.random()*6)+1;
    let d2 = Math.floor(Math.random()*6)+1;
    let total = d1 + d2;

    history.unshift(total);
    history = history.slice(0,20);

    document.getElementById("lastRoll").innerText = total;

    if (!point) {

        if (total == 7 || total == 11) {

            if (bets.pass)
                bankroll += bets.pass * 2;

            bets = {};
        } 
        else {
            point = total;
        }

    } 
    else {

        if (total == point) {

            if (bets.pass)
                bankroll += bets.pass * 2;

            point = null;
            bets = {};
        }

        else if (total == 7) {

            point = null;
            bets = {};
        }

        else if (bets[total]) {

            bankroll += payout(total, bets[total]) + bets[total];
        }
    }

    update();
}

function autoRoll() {
    setInterval(rollDice, 1500);
}

function resetGame() {
    bankroll = 5000;
    point = null;
    bets = {};
    history = [];
    update();
}

update();
