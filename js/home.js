const btn = document.querySelector("button");
const scoreEle = document.querySelector(".high-score");
const highest = localStorage.getItem("highest");

if (!localStorage.getItem("score"))
    localStorage.setItem("score", '0');

btn.addEventListener("click", () => {
    location.href = `/pages/quiz.html?q=${localStorage.getItem("continueQuiz") || Math.floor(Math.random() * 40)}&quiz=${localStorage.getItem("continue") || '1'}`;
});

if (highest)
    scoreEle.innerText = `Highest Score: ${highest}/20`;
