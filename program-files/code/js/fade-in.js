const section = document.getElementById('apparition-au-scroll');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            section.classList.add('is-visible');
            observer.unobserve(section);
        }
    });
});

observer.observe(section)