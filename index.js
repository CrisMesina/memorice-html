const totalCards = 12;
let cards = [];
let selectedCards = [];
let valueUsed = [];
let currentMove = 0;
let curr4entAttempts = 0;


let cardTemplate = '<div class="card"><div class="back"></div><div class="face"></div></div>';


function activate(e){
    if(currentMove < 2 ){
        e.target.classList.add('active');
        
        if(!selectedCards[0] || selectedCards[0] != e.target){
            selectedCards.push(e.target);
        }
        if(++currentMove == 2){

            curr4entAttempts++;
            document.querySelector('#stats').innerHTML = `${curr4entAttempts} intentos`;

            if(selectedCards[0].querySelectorAll('.face')[0].innerHTML == selectedCards[1].querySelectorAll('.face')[0].innerHTML){
                selectedCards = [];
                currentMove = 0;
            }
            else{
                setTimeout(()=>{
                    selectedCards[0].classList.remove('active');
                    selectedCards[1].classList.remove('active');
                    selectedCards = [];
                    currentMove = 0;
                }, 600);
            }
        }

    }

}


function randomValue(){
    let rnd = Math.floor(Math.random() * totalCards * 0.5);
    let values = valueUsed.filter(value => value == rnd);
    if(values.length < 2 ){
        valueUsed.push(rnd)
    } else{
        randomValue();
    }
}


for(let i = 0; i < totalCards; i++){
    let div = document.createElement('div');
    div.innerHTML = cardTemplate;
    cards.push(div);
    document.querySelector('#game').append(cards[i]);
    randomValue();
    cards[i].querySelectorAll('.face')[0].innerHTML = valueUsed[i];
    cards[i].querySelectorAll('.card')[0].addEventListener('click', activate);
}
