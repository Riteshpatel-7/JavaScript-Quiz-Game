import questions from "/data/data.js";
const colors = ["#d2e2c2", "#d6e2c2", "#dbe2c2", "#e1e2c2", "#e2dfc2", "#e2d9c2", "#e2d2c2", "#e2cac2", "#e2c2c2", "#da9292"];
const main = document.querySelector("main");
const volumeLogo = document.querySelector(".volume");
const rightAudio = new Audio("/asset/audio/rightanswer.mp3");
const wrongAudio = new Audio("/asset/audio/wronganswer.mp3");

let time = 30, currentColor = -1, isTimeUp = false;
let isClicked = false;
let score = parseInt(localStorage.getItem("score"));
let is_muted = localStorage.getItem("muted") === "true";

// Get the current URL
const url = new URL(window.location.href);
// Get query parameters from the URL
const params = new URLSearchParams(url.search);
// Example: Retrieve a specific parameter
let randomQuizNum = parseInt(params.get('q')), currentQuizNum = parseInt(params.get("quiz"));
const rightAnsIndex = questions[randomQuizNum].options.indexOf(questions[randomQuizNum].answer);

if (is_muted)
    volumeLogo.src = "/asset/images/icon_VolumeMute.png";

main.innerHTML = `<div class="quiz-number">
                <div class="ele">${currentQuizNum.toString().padStart(2, '0')}/20</div>
            </div>
            <div class="quiz">${questions[randomQuizNum].question}</div>
            <div class="timer">
                <div class="ele">00:${time.toString().padStart(2, '0')}</div>
            </div>
            <div class="options">
                <div class="option" id="op-0">${questions[randomQuizNum].options[0]} <img src="/asset/images/correct.png" class="r"> <img src="/asset/images/wrong.png" class="w"></div>
                <div class="option" id="op-1">${questions[randomQuizNum].options[1]} <img src="/asset/images/correct.png" class="r"> <img src="/asset/images/wrong.png" class="w"></div>
                <div class="option" id="op-2">${questions[randomQuizNum].options[2]} <img src="/asset/images/correct.png" class="r"> <img src="/asset/images/wrong.png" class="w"></div>
                <div class="option" id="op-3">${questions[randomQuizNum].options[3]} <img src="/asset/images/correct.png" class="r"> <img src="/asset/images/wrong.png" class="w"></div>
            </div>
            <div class="next">
                <button class="ele">Next ></button>
            </div>`

const timerEle = document.querySelector(".timer>.ele");
const id = setInterval(() => {
    time--;
    timerEle.innerText = `00:${time.toString().padStart(2, '0')}`;
    if (time % 3 === 0)
        document.body.style.backgroundColor = `${colors[++currentColor]}`;
    if (time === 0) {
        isTimeUp = true;
        if(!isClicked)
            document.querySelector(`#op-${rightAnsIndex}`).classList.add("right", "reduce-opacity");
        //if (!localStorage.getItem("continue") || parseInt(localStorage.getItem("continue")) <= currentQuizNum)
        localStorage.setItem("continue", `${++currentQuizNum}`);
        randomQuizNum = randomQuizNum === 39 ? 0 : ++randomQuizNum; //39 is number of ele in database
        localStorage.setItem("continueQuiz", `${randomQuizNum}`); //for continue game from here
    }
    if (time === 0 || isClicked)
        clearInterval(id);
}, 1000);

document.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", () => {
        if (!isClicked && !isTimeUp) {
            if (`${rightAnsIndex}` !== option.id.split('-')[1]) {
                option.classList.add("wrong");
                if (!is_muted) {
                    navigator.vibrate(200); // Vibrates for 200 milliseconds
                    wrongAudio.play();
                }
            }
            else {
                if (!is_muted)
                    rightAudio.play();
                localStorage.setItem("score", `${++score}`);
            }
            document.querySelector(`#op-${rightAnsIndex}`).classList.add("right");
            isClicked = true;

            //if (!localStorage.getItem("continue") || parseInt(localStorage.getItem("continue")) <= currentQuizNum)
            localStorage.setItem("continue", `${++currentQuizNum}`);
            randomQuizNum = randomQuizNum === 39 ? 0 : ++randomQuizNum; //39 is number of ele in database
            localStorage.setItem("continueQuiz", `${randomQuizNum}`); //for continue game from here
        }
    });
});

document.querySelector(".next>.ele").addEventListener("click", () => {
    if (currentQuizNum - 1 === 20) {
        location.href = "/pages/result.html";
    }
    else if (isClicked || isTimeUp) {
        location.href = `/pages/quiz.html?q=${randomQuizNum}&quiz=${localStorage.getItem("continue") || currentQuizNum}`;
    }
    else
        alert("Choose an option first");
});

volumeLogo.addEventListener("click", () => {
    if (volumeLogo.src.split("/").at(-1) === "icon_Volume.png")
        volumeLogo.src = "/asset/images/icon_VolumeMute.png";
    else
        volumeLogo.src = "/asset/images/icon_Volume.png";
    is_muted = !is_muted;
    localStorage.setItem("muted", JSON.stringify(is_muted));
});

if (performance.navigation.type === 1) {
    location.href = '/';
}