// Function to show the next question

// function nextQuestion(num) {

//     document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));

//     document.getElementById(`q${num}`).classList.remove('hidden');

// }



function nextQuestion(num) {

    const screens = document.querySelectorAll('.screen');

   

    // 1. ყველა არსებულ ეკრანს ვადებთ გაქრობის ეფექტს

    screens.forEach(screen => {

        if (!screen.classList.contains('hidden')) {

            screen.style.opacity = '0';

            screen.style.transform = 'scale(0.9)';

           

            // 2. 0.5 წამის შემდეგ (როცა გაქრება), ვმალავთ და ვაჩენთ ახალს

            setTimeout(() => {

                screen.classList.add('hidden');

               

                const nextScreen = document.getElementById(num === 'final' ? 'final-screen' : `q${num}`);

                if (nextScreen) {

                    nextScreen.classList.remove('hidden');

                    nextScreen.classList.add('fade-in');

                    nextScreen.style.opacity = '1';

                    nextScreen.style.transform = 'scale(1)';

                }

            }, 500);

        }

    });

}



// Logic for Correct Answers (Hearts)

// function handleCorrect(currentNum) {

//     createHearts();

//     setTimeout(() => {

//         nextQuestion(currentNum + 1);

//     }, 1000);

// }



function handleCorrect(currentNum) {

    createHearts();

    // 0.8 წამი დაველოდოთ, რომ გულები დაინახოს და მერე გადავიდეს

    setTimeout(() => {

        nextQuestion(currentNum + 1);

    }, 800);

}



// Question 2: Dodge the "Sun" button

function dodgeSun() {

    const sunBtn = document.getElementById('sun-btn');

    sunBtn.style.opacity = "0.5";

    sunBtn.innerText = "მზე";

    sunBtn.disabled = true;

}



// Question 4: Moving "No" button

const noBtn = document.getElementById('no-btn');

// noBtn.addEventListener('mouseover', () => {

//     const x = Math.random() * (window.innerWidth - 100);

//     const y = Math.random() * (window.innerHeight - 50);

//     noBtn.style.position = 'absolute';

//     noBtn.style.left = `${x}px`;

//     noBtn.style.top = `${y}px`;

   

//     // Disappear and reappear logic

//     noBtn.style.display = 'none';

//     setTimeout(() => {

//         noBtn.style.display = 'block';

//     }, 300);

// });

noBtn.addEventListener('mouseover', () => {
    // ეკრანის ზომას ვაკლებთ უფრო მეტს (მაგალითად 200-ს), რომ შუაში დარჩეს
    const padding = 100;
    const x = Math.random() * (window.innerWidth - padding * 2) + padding;
    const y = Math.random() * (window.innerHeight - padding * 2) + padding;
    
    noBtn.style.position = 'fixed'; // 'fixed' უფრო საიმედოა, რომ ეკრანზე დარჩეს
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    
    // გაქრობა-გაჩენა
    noBtn.style.display = 'none';
    setTimeout(() => {
        noBtn.style.display = 'block';
    }, 300);
});

// Final Screen

function showFinal() {

    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));

    document.getElementById('final-screen').classList.remove('hidden');

    createHearts();

    setInterval(createHearts, 500); // Continuous hearts

}



// Heart Creator

function createHearts() {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement('div');

        heart.classList.add('heart');

        heart.innerHTML = '❤️';

        heart.style.left = Math.random() * 100 + 'vw';

        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';

        document.body.appendChild(heart);

       

        setTimeout(() => heart.remove(), 4000);

    }

}