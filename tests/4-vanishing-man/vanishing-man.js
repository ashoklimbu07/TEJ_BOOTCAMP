/* eslint-disable no-useless-escape */
/* eslint-disable no-unused-vars */
// What is ASCIIART? Check the README.md or Workshop to see why ASCIIART is defined in your file.
const ASCIIART = [
  `

  O   
 /|\
 / \ 

=========`,
  `

  O      
 /|\ 
 /       


=========`,
  `

  O      
 /|  


=========`,
  `

  O      
 /|      


=========`,
  `

  O      
  |      


=========`,
  `

  O      



=========`,
  `





=========`,
];
class VanishingMan {
    constructor (secret){
        this.secretWord=secret.split('');
        this.remainingGuess=6;
        this.lettersGuessed=[];
        this.gameState='playing';
    }

submitGuess(char){
    char = char.toLowercase();
    if(this.gameState==='playing'){
        if(!this.lettersGuessed.includes(char)){
            this.lettersGuessed.push(char);
            if(!this.secretWord.some((letter)=> letter.toLowerCase()===char)){

            }
        }
    }
}

computeGameState(){
if (this.remainingGuess===0){
    this.gameState='lost';
}
let winState=true;
for (let letter of this.secretWord) {
  if (letter === " ") continue;

  if (!this.lettersGuessed.includes(letter.toLowerCase())) {
    winState = false;
    break;
  }
}
if (winState===true){
this.gameState=" won";
}

}
getSecretWordPuzzle(){
  let puzzle = "";
  for (let letter of this.secretWord) {
    if (letter === " ") {
      puzzle += " ";
    } else if (this.lettersGuessed.includes(letter.toLowerCase())) {
      puzzle += letter;
    } else {
      puzzle += "#";
    }
  }

  return puzzle;
}
getGameStateMessage(){
    if(this.gameState==='lost'){
        return `Game Over , the word was 'rubber duck':\n ${ASCIIART[0]}`  
    }
    else if (this.gameState==='won'){
        return    `Winner Winner Chicken Dinner ,you won!`
    }
    return `There is a total of ${this.remainingGuess} guesses reamining :\n ${ASCIIART[this.remainingGuesses]}`
}
}
function simulateVanishingMan(secretWord) {
  const game = new VanishingMan(secretWord);
   const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  for (let letter of alphabet) {
    if (game.gameState !== 'playing') break;
    game.submitGuess(letter);
    game.computeGameState();
  }
    
  return game.gameState;
 
}