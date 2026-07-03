// =========================
// DARK MODE
// =========================

function toggleTheme() {
    document.body.classList.toggle("dark");
}

// =========================
// SEARCH
// =========================

function searchSection() {
    const input = document.getElementById("searchInput").value.trim().toLowerCase();
    const section = document.getElementById(input);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        alert("Search: home, services, portfolio, team, faq, contact");
    }
}

// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

function revealSections() {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// =========================
// LOADER FIX
// =========================

// ===========================
// PREMIUM LOADER
// ===========================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },600);

    },2000);

});

// =========================
// CHATBOT
// =========================

function toggleChat() {
    const chat = document.getElementById("chatBox");
    chat.style.display = chat.style.display === "block" ? "none" : "block";
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBody = document.getElementById("chatBody");

    const message = input.value.trim();
    if (message === "") return;

    chatBody.innerHTML += `<p><strong>You:</strong> ${message}</p>`;

    let reply = "Sorry, I didn't understand that.";
    const text = message.toLowerCase();

    if (text.includes("hi") || text.includes("hello")) {
        reply = "👋 Hello! Welcome to Shalox.";
    } else if (text.includes("services")) {
        reply = "We provide Mobile Apps, Websites and AI Solutions.";
    } else if (text.includes("website")) {
        reply = "We build modern responsive websites.";
    } else if (text.includes("app")) {
        reply = "We develop Android & iOS mobile applications.";
    } else if (text.includes("ai")) {
        reply = "We build AI chatbots and automation solutions.";
    } else if (text.includes("contact")) {
        reply = "Use the Contact form below to reach us.";
    }

    setTimeout(() => {
        chatBody.innerHTML += `<p><strong>Shalox AI:</strong> ${reply}</p>`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);

    input.value = "";
}

// =========================
// BACK TO TOP
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (!topBtn) return;

    topBtn.style.display =
        window.scrollY > 300 ? "block" : "none";
});

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// =========================
// EMAILJS CONTACT FORM (FIXED)
// =========================

window.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm(
            "service_ra2odo9",
            "template_umhpq75",
            this
        )
        .then(() => {
            alert("✅ Message Sent Successfully!");
            contactForm.reset();
        })
        .catch((error) => {
            console.log("EmailJS Error:", error);
            alert("❌ Failed to Send Message!");
        });
    });

});
window.addEventListener("load", () => {
    revealSections();
});
const counters = document.querySelectorAll(".counter");

console.log(counters.length);
// ===========================
// COUNTER
// ===========================

function runCounter() {

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const increment = Math.ceil(target / 100);

        const updateCounter = () => {

            count += increment;

            if (count >= target) {
                counter.innerText = target;
            } else {
                counter.innerText = count;
                requestAnimationFrame(updateCounter);
            }

        };

        updateCounter();

    });

}

window.addEventListener("load", runCounter);
console.log(document.querySelectorAll(".counter"));
// ===========================
// FAQ
// ===========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.querySelector(".faq-question").addEventListener("click", () => {

        item.classList.toggle("active");

    });

});
// ===========================
// IMAGE POPUP
// ===========================

function openImage(src){

    document.getElementById("lightbox").style.display="flex";

    document.getElementById("lightbox-img").src=src;

}

function closeImage(){

    document.getElementById("lightbox").style.display="none";

}
// ===========================
// MOBILE MENU
// ===========================

function toggleMenu(){

    document.getElementById("navLinks").classList.toggle("active");

}
// ===========================
// TYPING EFFECT
// ===========================

const words = [

    "Mobile Apps",
    "Modern Websites",
    "AI Solutions",
    "UI/UX Design",
    "Cloud Services"

];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function type(){

    if(!typing) return;

    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1800);

    }

}

function erase(){

    if(charIndex>0){

        typing.textContent=words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(erase,50);

    }

    else{

        wordIndex++;

        if(wordIndex>=words.length){

            wordIndex=0;

        }

        setTimeout(type,300);

    }

}

window.addEventListener("load",type);
// ===========================
// SCROLL PROGRESS BAR
// ===========================

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});
// ===========================
// SCROLL PROGRESS BAR
// ===========================

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        percent + "%";

});