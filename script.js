let scoreDisplayLeft = document.querySelector(".score-display-left");
let homeScore = 0;
    
let scoreDisplayRight = document.querySelector(".score-display-right");
let guestScore = 0;

// BUTTONS
const homeBtns = [
    document.querySelector(".h-btn1"),
    document.querySelector(".h-btn2"),
    document.querySelector(".h-btn3")
]

const guestBtns = [
    document.querySelector(".g-btn1"),
    document.querySelector(".g-btn2"),
    document.querySelector(".g-btn3")
]


// HOME SCORE BOARD WITH BUTTONS
homeBtns[0].addEventListener('click', () => {
    homeScore++;
    scoreDisplayLeft.textContent = homeScore;
});
homeBtns[1].addEventListener('click', () => {
    homeScore+=2;
    scoreDisplayLeft.textContent = homeScore;
});
homeBtns[2].addEventListener('click', () => {
    homeScore+=3;
    scoreDisplayLeft.textContent = homeScore;
});

// GUEST SCORE BOARD WITH BUTTONS
guestBtns[0].addEventListener('click', () => {
    guestScore++;
    scoreDisplayRight.textContent = guestScore;
});
guestBtns[1].addEventListener('click', () => {
    guestScore+=2;
    scoreDisplayRight.textContent = guestScore;
});
guestBtns[2].addEventListener('click', () => {
    guestScore+=3;
    scoreDisplayRight.textContent = guestScore;
});