console.log("************** DELIVERABLE 05 *********************");

class SlotMachine {
  constructor() {
    this.coins = 0; 
  }

  play() {
    this.coins++; 

    const reels = [0, 1, 2].map(() => Math.random() < 0.5);

    if (reels.every(val => val === true)) {
      console.log(`Congratulations!!!. You won ${this.coins} coins!!`);
      this.coins = 0; 
    } else {
      console.log("Good luck next time!!");
    }
  }
}

const machine1 = new SlotMachine();
machine1.play();
machine1.play();
machine1.play();
machine1.play();
machine1.play();
