
function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult")
    const diceImages = document.getElementById("diceImages")
    const values = [];
    const images = [];

    for(let i = 0; i < numOfDice; i++){
        const value = Math.floor(Math.random() * 6) + 1 ;
        //Math.random gives a number for 0-.999999 etc, it will never reach 6.
        //Math.floor will round that number down to 5, giving us random number 0-5. 
        // 6 options. We want 1-6 so well add an offset of 1.
        values.push(value);
        images.push(`<img src="images/${value}.png">`);
        
    }

    diceResult.textContent = `dice: ${values.join(`, `)}`;
    diceImages.innerHTML = images.join(``);
}



