function crownEffect() {
    // Экранның сілкінуі (Reze-дегідей)
    document.body.style.animation = "shake 0.5s";
    
    // Түймені басқанда "Көңіл көтеру" хабарламасы
    alert("IT'S GO TIME! 👑 Король ойынға шықты!");

    // Суретке "Алтын жарқыл" классын қосу
    const img = document.getElementById('lebron-img');
    img.classList.add('golden-glow');
    
    setTimeout(() => {
        // Сілкініс анимациясын тоқтату
        document.body.style.animation = "";
        // Жарқылды аздан соң алып тастау
        img.classList.remove('golden-glow');
    }, 500);
}

// CSS-ке сілкініс анимациясын қосу
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0% { transform: translate(2px, 2px) rotate(0deg); }
        25% { transform: translate(-2px, -2px) rotate(1deg); }
        50% { transform: translate(4px, 1px) rotate(-1deg); }
        75% { transform: translate(-2px, -1px) rotate(1deg); }
        100% { transform: translate(0px, 0px) rotate(0deg); }
    }
    /* Жарқыл классы */
    .golden-glow {
        filter: drop-shadow(0 0 80px #ffbf00) !important;
        transition: filter 0.3s;
    }
`;
document.head.appendChild(style);