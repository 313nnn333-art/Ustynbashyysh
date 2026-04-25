const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const title = document.getElementById('title');
const btnGroup = document.getElementById('buttons');

// Батырманы қашыру
function escape() {
    const padding = 50;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

noBtn.addEventListener('mouseover', escape);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    escape();
});

// "Иә" басқандағы әрекет
yesBtn.addEventListener('click', () => {
    title.innerHTML = "Рақмет, Дилияр! 🥰<br>Сені жақсы көрем!";
    title.classList.add('success-text');
    
    btnGroup.style.display = 'none';
    noBtn.style.display = 'none';

    // Қызыл жүректер жаудыру
    for(let i = 0; i < 50; i++) {
        setTimeout(() => {
            const h = document.createElement('div');
            h.className = 'heart';
            h.innerHTML = '❤️';
            h.style.left = Math.random() * 100 + 'vw';
            h.style.fontSize = Math.random() * 25 + 20 + 'px';
            h.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
            document.body.appendChild(h);
            
            setTimeout(() => h.remove(), 3000);
        }, i * 70);
    }
});
