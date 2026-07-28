let choices = document.querySelectorAll(".option");
let msg = document.querySelector("#msg")
let userScore = 0;
let compScore = 0;


choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        let userChoice = choice.getAttribute("id")

        playgame(userChoice);
    })
})
const genCompChoice = () => {
    let options = ["Stone", "Paper", "Scissor"];
    let random = Math.floor(Math.random() * 3);

    const compChoice = options[random];
    return compChoice;


}


const playgame = (userChoice) => {

    const compChoice = genCompChoice();
    console.log("userChoice=", userChoice);
    console.log("comp=", compChoice);

    if (userChoice === compChoice) {
        msg.innerText = "It's a Draw";
    } else if (userChoice === "Stone" && compChoice === "Scissor") {
        msg.innerText = `(Your Selection: ${userChoice}) beats (${compChoice})!! You Won`;
        userScore++;
        document.querySelector("#user-score").innerText = userScore;

    } else if (userChoice === "Paper" && compChoice === "Stone") {
        msg.innerText = `(Your Selection: ${userChoice}) beats (${compChoice})!! You Won`;
        userScore++;
        document.querySelector("#user-score").innerText = userScore;

    } else if (userChoice === "Scissor" && compChoice === "Paper") {
        msg.innerText = `(Your Selection: ${userChoice}) beats (${compChoice})!! You Won`;
        userScore++;
        document.querySelector("#user-score").innerText = userScore;

    } else {
        msg.innerText = `(${compChoice}) beats (Your Selection: ${userChoice})!! You Loose`;
        compScore++;
        document.querySelector("#comp-score").innerText = compScore;
    }

}

