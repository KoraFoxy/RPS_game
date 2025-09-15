// Array with choices
const choices = ['rock', 'paper', 'scissors'];

//Computer's choice
let randomComputerChoice = () => {
    const random = Math.floor(Math.random() * choices.length);
    return choices[random];
};

//game function:

const playGame = playerChoice => {
    const computerChoice = randomComputerChoice();
    const result = definWinner(playerChoice, computerChoice);
    document.getElementById('result').textContent = "Your choice: " + playerChoice + ".   Computer's choice: " + computerChoice + ". " + result;
};

//Definition of the winner

const definWinner = (playerChoice, computerChoice) => {
    if (playerChoice === computerChoice) {
        return 'Try again!';
    }
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'You won!';
    } else
    return 'Better luck next time!';
};


//Event handlers for buttons:

document.getElementById('rock').addEventListener('click', () => playGame('rock'));
document.getElementById('paper').addEventListener('click', () => playGame('paper'));
document.getElementById('scissors').addEventListener('click', () => playGame('scissors'));


