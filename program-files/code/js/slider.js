const carrousel = document.querySelector('.carrousel');
const imageContainers = carrousel.querySelectorAll('.image-container');
const boutonPrecedent = carrousel.querySelector('.bouton-precedent');
const boutonSuivant = carrousel.querySelector('.bouton-suivant');

let indexImageActive = 0;

function afficherImageActive() {
    imageContainers.forEach((imageContainer, index) => {
        imageContainer.classList.remove('active');
        if (index === indexImageActive) {
            imageContainer.classList.add('active');
        }
    });
}

boutonPrecedent.addEventListener('click', () => {
    indexImageActive--;
    if (indexImageActive < 0) {
        indexImageActive = imageContainers.length - 1;
    }
    afficherImageActive();
});

boutonSuivant.addEventListener('click', () => {
    indexImageActive++;
    if (indexImageActive >= imageContainers.length) {
        indexImageActive = 0;
    }
    afficherImageActive();
});

let interval = setInterval(function() {
    indexImageActive++;
    if (indexImageActive >= imageContainers.length) {
        indexImageActive = 0;
    }
    afficherImageActive();
}, 6000);

afficherImageActive();
