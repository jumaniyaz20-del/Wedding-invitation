const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

// INTRO АЧУУ
document.getElementById("openInvitation").addEventListener("click", () => {
    intro.classList.add("hide");
    mainContent.classList.remove("hidden");

    const music = document.getElementById("weddingMusic");
    music.play().catch(() => {});
    setTimeout(() => {
        intro.style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
        observeAnimations();
    }, 1000);
});


// SCROLL АНИМАЦИЯЛАРЫ
function observeAnimations() {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(element => observer.observe(element));
}


// ДЕКАБРЬ 2026 КАЛЕНДАРЫ
function createCalendar() {
    const calendar = document.getElementById("calendarGrid");

    const year = 2026;
    const month = 11;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Дүйшөмбүдөн баштоо
    const offset = (firstDay + 6) % 7;

    for (let i = 0; i < offset; i++) {
        const empty = document.createElement("span");
        calendar.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = day;

        if (day === 29) {
            button.classList.add("wedding-day");
            button.title = "Үйлөнүү тою";
        }

        calendar.appendChild(button);
    }
}

createCalendar();


// COUNTDOWN
function updateCountdown() {
    const weddingDate = new Date(2026, 11, 29, 16, 0, 0);
    const now = new Date();
    const difference = weddingDate - now;

    if (difference <= 0) {
        document.getElementById("countdown").innerHTML =
            "<p>Бүгүн биздин өзгөчө күнүбүз! ❤️</p>";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// WHATSAPP RSVP
document.getElementById("rsvpForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const attendance = document.getElementById("attendance").value;

    if (!name) {
        alert("Атыңызды жазыңыз!");
        return;
    }

    // Бул жерге WhatsApp номерин жаз
    const phoneNumber = "996773802579";

    const message =
        "Саламатсызбы! Менин атым: " + name +
        ". Тойго катышуу боюнча жообум: " + attendance +
        ". Абдижалил жана Нураиданын үйлөнүү тоюна.";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});


// КЫРГЫЗЧА / ОРУСЧА ТИЛ
const translations = {
    ky: {
        "СИЗДИ ТОЮБУЗГА ЧАКЫРАБЫЗ": "СИЗДИ ТОЮБУЗГА ЧАКЫРАБЫЗ",
        "БИЗДИН ӨЗГӨЧӨ КҮНҮБҮЗ": "БИЗДИН ӨЗГӨЧӨ КҮНҮБҮЗ"
    },
    ru: {
        "СИЗДИ ТОЮБУЗГА ЧАКЫРАБЫЗ": "ПРИГЛАШАЕМ НА НАШУ СВАДЬБУ",
        "БИЗДИН ӨЗГӨЧӨ КҮНҮБҮЗ": "НАШ ОСОБЕННЫЙ ДЕНЬ"
    }
};

let currentLanguage = "ky";

document.getElementById("langToggle").addEventListener("click", function() {
    currentLanguage = currentLanguage === "ky" ? "ru" : "ky";

    this.textContent = currentLanguage === "ky" ? "RU" : "KG";

    document.querySelectorAll(".eyebrow").forEach(element => {
        const original = element.dataset.original || element.textContent;
        element.dataset.original = original;

        element.textContent =
            translations[currentLanguage][original] || original;
    });
});