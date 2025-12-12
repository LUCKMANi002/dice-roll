let imagesArrey = [
  "images/dice1.png",
  "images/dice2.png",
  "images/dice3.png",
  "images/dice4.png",
  "images/dice5.png",
  "images/dice6.png"
];

 const diceHead = document.getElementById("dice-head")
 const rollButton = document.getElementById("roll-button")
 const sumOutPut = document.getElementById("sum-outPut")
 const displayImages = document.getElementById("display-images")
 const resetButton = document.getElementById("reset-button")
 
 const dice1Imge = document.getElementById("dice1-image")
 const dice2imge = document.getElementById("dice2-image")

 rollButton.addEventListener("click", function(images){
  
  
 let numberGenerater = Math.floor(Math.random()*6)+1
 let Generaternumber = Math.floor(Math.random()*6)+1
 let sum = '';
 
   /*(MAELEZO) hizi uwezi  kuzitumia mmpaka uwandike code
    zake kwenye hml kama umeandika code zake kwenye js
    azita fanya kazi zitakuwa zikitoa null kwa sababu kamavile
    unataka kutoa picha nne lakin una mbili, mbili azipo kwne dom */
   // dice1Imge.src =imagesArrey[numberGenerater -1]
   // dice2imge.src =imagesArrey[Generaternumber -1]
  
   /*(MAELEZO)na kama code umeiweka kwenye js baaas unatakiwa kuweka code hii*/
   /*        
        <img src="${imagesArrey[numberGenerater -1]}" alt="Dice 1" id="dice1">
       <img src="${imagesArrey[Generaternumber -1]}" lt="Dice 2"  id="dice2">
  `
    */

  //(maelezo) 
  /* ${imagesArrey[Generaternumber -1]} .... hapo tunachukuwa 
    generate number =1  index ya 1 - 1 = 0  hapo tuna chukuwa item ya kwanza
    kisha generate number =2  index ya 2 - 1 = 1  hapo tuna chukuwa item ya pili
    adi mwisho wa item zetu na generate zetu tulizo set
    na tuna tumia hii kwa sababu user anaanza na 1,  na arreyninaanza na 0.
    */
  sum = Generaternumber+numberGenerater;
  displayImages.innerHTML=`
   
   <img class="image-slide" src="${imagesArrey[numberGenerater -1]}" alt="Dice 1" id="dice1">
   <img class="image-slide" src="${imagesArrey[Generaternumber -1]}" lt="Dice 2"  id="dice2">
  `
  sumOutPut.textContent= `
   sum:${sum}
  `
  if(numberGenerater===Generaternumber){
    diceHead.textContent = "you won"
    }else{
    diceHead.textContent ="";
  }

})

resetButton.addEventListener("click", function(){
  displayImages.innerHTML=""
  sumOutPut.textContent= "sum:"
   diceHead.textContent =""
})


//console.log()