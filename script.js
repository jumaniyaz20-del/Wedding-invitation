// =================================
// 1. ЧАКЫРУУ КАТТЫ АЧУУ
// =================================

const openButton = document.getElementById("openInvitation");
const intro = document.getElementById("intro");

document.body.style.overflow = "hidden";

openButton.addEventListener("click", function() {
    intro.classList.add("hide");
    document.body.style.overflow = "auto";
});


// =================================
// 2. ДЕКАБРЬ 2026 КАЛЕНДАРЫ
// =================================

const calendar = document.getElementById("calendarDays");

const year = 2026;
const month = 11;
const weddingDay = 29;

const firstDay = new Date(year, month, 1).getDay();
const offset = (firstDay + 6) % 7;

const totalDays = new Date(year, month + 1, 0).getDate();

for (let i = 0; i < offset; i++) {
    const empty = document.createElement("span");
    calendar.appendChild(empty);
}

for (let day = 1; day <= totalDays; day++) {
    const item = document.createElement("span");

    item.textContent = day;

    if (day === weddingDay) {
        item.classList.add("wedding-day");
        item.title = "Биздин үйлөнүү тоюбуз!";
    }

    calendar.appendChild(item);
}


// =================================
// 3. ТОЙГО ЧЕЙИНКИ ТАЙМЕР
// =================================

const weddingDate = new Date(
    2026, 11, 29, 18, 0, 0
).getTime();

function updateTimer() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);


// =================================
// 4. БӨЛҮМДӨРДҮН АНИМАЦИЯСЫ
// =================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// =================================
// 5. WHATSAPP RSVP СИСТЕМАСЫ
// =================================

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document
        .getElementById("guestName")
        .value.trim();

    const attendance = document
        .getElementById("attendance")
        .value;

    const message = document
        .getElementById("guestMessage")
        .value.trim();

    // WhatsApp номери
    const phone = "996773802579";

    if (!name || !attendance) {
        alert("Сураныч, аты-жөнүңүздү жана жообуңузду толтуруңуз!");
        return;
    }

    const whatsappMessage =
        "Салам! Үйлөнүү тоюна жооп берип жатам. ❤️\n\n" +
        "👤 Аты-жөнү: " + name + "\n" +
        "📩 Жообу: " + attendance + "\n" +
        "💌 Каалоо-тилеги: " + (message || "Жазылган жок") +
        "\n\nАбдижалил & Нураида\n29.12.2026";

    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
});