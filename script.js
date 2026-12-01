let score = 0;
let timeLeft = 0;
let playing = false;
let timer;

const target = document.getElementById("target");

function moveTarget() {

    let area = document.getElementById("gameArea");

    let x = Math.random() * (area.clientWidth - 50);
    let y = Math.random() * (area.clientHeight - 50);

    target.style.left = x + "px";
    target.style.top = y + "px";
}

function startGame() {

    clearInterval(timer);

    score = 0;

    document.getElementById("score").innerHTML = 0;

    timeLeft = parseInt(document.getElementById("timeInput").value);

    document.getElementById("time").innerHTML = timeLeft;

    document.getElementById("result").innerHTML = "";

    playing = true;

    target.style.display = "block";

    moveTarget();

    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("time").innerHTML = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            playing = false;

            target.style.display = "none";

            document.getElementById("result").innerHTML =
                "HẾT GIỜ! Tổng điểm đạt được: " + score;
        }

    }, 1000);
}

target.onclick = function () {

    if (!playing) return;

    score++;

    document.getElementById("score").innerHTML = score;

    moveTarget();
}

function changeColor() {

    if (!playing) return;

    document.body.style.backgroundColor =
        "#" + Math.floor(Math.random() * 16777215).toString(16);
}

function showPlayer() {

    document.getElementById("player").innerHTML =
        "Mã sinh viên: 241A010778";
}