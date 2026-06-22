

let firstCard = 2
let secondCard = 6

let sum = firstCard + secondCard

if (sum < 21) {
    console.log("you still in the game, want draw new card?");
    console.log(sum);
}

else if (sum === 21) {
    console.log("YOU WIN THE GAME");
    console.log(sum);
}

else if (sum > 21) {
    console.log("YOU LOSE");
    console.log(sum);
}