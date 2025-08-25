if (performance.navigation.type === 1) {
    location.href = '/';
}

const scoreEle = document.querySelector(".score");
const score = parseInt(localStorage.getItem("score"));
const rightAnsPercentage = score*100/20;

scoreEle.innerHTML = `<div class="right">
                    <div class="text">${rightAnsPercentage}%</div>
                </div>
                <div class="wrong">
                    <div class="text">${100 - rightAnsPercentage}%</div>
                </div>
                <div class="max-score">
                    <div class="obtain">
                        
                    </div>
                </div>
                ${score}/20`;

document.querySelector(".obtain").style.width = `${rightAnsPercentage}%`;   

if(!localStorage.getItem("highest"))
    localStorage.setItem("highest", `${score}`);
else if(score > parseInt(localStorage.getItem("highest")))
    localStorage.setItem("highest", `${score}`);

document.querySelector(".back>button").addEventListener("click", ()=>{
    location.href = '/';
});

localStorage.setItem("score", '0');
localStorage.removeItem("continue");
localStorage.removeItem("continueQuiz");