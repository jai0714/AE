/* INTRO HEARTS */

function createIntroHearts(){

    const container=document.getElementById('introHearts');

    const hearts=['💕','💖','💗','💘','💝'];

    for(let i=0;i<15;i++){

        const heart=document.createElement('div');

        heart.className='floating-heart';

        heart.textContent=
        hearts[Math.floor(Math.random()*hearts.length)];

        heart.style.left=Math.random()*100+'%';
        heart.style.top=Math.random()*100+'%';

        heart.style.animationDelay=
        Math.random()*5+'s';

        container.appendChild(heart);
    }
}

/* OPEN */

function openConfession(){

    document
    .getElementById('introPage')
    .classList
    .add('hidden');

    setTimeout(()=>{

        startMiniGame();

        createPeonies();

        createFloatingPetals();

        const bgMusic =
        document.getElementById('bgMusic');

        bgMusic.play();

    },500);
}

/* PEONIES */

function createPeonies(){

    const field=document.getElementById('peonyField');

    const flowers=['🌸','💮','🌺','🪷'];

    for(let i=0;i<18;i++){

        const peony=document.createElement('div');

        peony.className='peony';

        peony.textContent=
        flowers[Math.floor(Math.random()*flowers.length)];

        peony.style.left=Math.random()*100+'%';

        peony.style.top=Math.random()*100+'%';

        peony.style.animationDelay=
        Math.random()*5+'s';

        field.appendChild(peony);
    }
}

/* PETALS */

function createFloatingPetals(){

    const container=
    document.getElementById('floatingPetals');

    const petals=['🌸','💮','🌺'];

    setInterval(()=>{

        const petal=document.createElement('div');

        petal.className='petal';

        petal.textContent=
        petals[Math.floor(Math.random()*petals.length)];

        petal.style.left=Math.random()*100+'%';

        petal.style.animationDuration=
        (Math.random()*3+5)+'s';

        container.appendChild(petal);

        setTimeout(()=>{
            petal.remove();
        },8000);

    },1000);
}

/* MINI GAME QUESTIONS */

const questions=[


{
    question:"What nickname do I call you?",

    choices:[
        "Pre",
        "Boi",
        "Tol",
        "Par"
    ],

    answer:"Boi"
}



];

/* GAME */

let currentQuestion=0;

function startMiniGame(){

    document.getElementById('miniGame')
    .style.display='flex';

    loadQuestion();
}

function loadQuestion(){

    const question =
    document.getElementById('questionText');

    const choicesContainer =
    document.getElementById('choicesContainer');

    const box =
    document.querySelector('.game-box');

    /* RESET */

    choicesContainer.innerHTML='';

    question.classList.remove('question-transition');

    void question.offsetWidth;

    /* QUESTION */

    question.textContent =
    questions[currentQuestion].question;

    /* ANIMATION */

    question.classList.add('question-transition');

    box.classList.add('question-transition');

    setTimeout(()=>{

        box.classList.remove('question-transition');

    },600);

    /* CREATE CHOICES */

    questions[currentQuestion]
    .choices
    .forEach(choice=>{

        const button =
        document.createElement('button');

        button.className='choice-btn';

        button.textContent=choice;

        button.onclick=()=>{

            checkAnswer(choice,button);
        };

        choicesContainer.appendChild(button);
    });
}

function checkAnswer(selected,button){

    const message =
    document.getElementById('gameMessage');

    const box =
    document.querySelector('.game-box');

    const correct =
    questions[currentQuestion].answer;

    if(selected===correct){

        /* CORRECT */

        button.classList.add('choice-correct');

        box.classList.add('correct-answer');

        message.textContent='Correct 💜';

        setTimeout(()=>{

            box.classList.remove('correct-answer');

            currentQuestion++;

            if(currentQuestion < questions.length){

                loadQuestion();

            }else{

                message.textContent =
                'You unlocked my heart 💕';

                setTimeout(()=>{

                    document
                    .getElementById('miniGame')
                    .style.display='none';

                    document
                    .getElementById('mainContent')
                    .classList.add('visible');

                    document
                    .getElementById('musicControl')
                    .style.display='block';

                },1500);
            }

        },700);

    }else{

        /* WRONG */

        button.classList.add('choice-wrong');

        box.classList.add('wrong-answer');

        message.textContent='Try again 💔';

        setTimeout(()=>{

            button.classList.remove('choice-wrong');

            box.classList.remove('wrong-answer');

        },500);
    }
}

/* START */

createIntroHearts();

/* MUSIC CONTROL */

const music =
document.getElementById('bgMusic');

const musicButton =
document.getElementById('musicControl');

musicButton.addEventListener('click',()=>{

    if(music.paused){

        music.play();

        musicButton.innerHTML='🎵';

    }else{

        music.pause();

        musicButton.innerHTML='🔇';
    }
});

