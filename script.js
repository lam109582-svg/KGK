const API = "https://69137a07f34a2ff1170c1b32.mockapi.io/testimonials";

let data = [];
let current = 0;

async function loadData() {
    const res = await fetch(API);
    data = await res.json();
    createDots();
    updateUI();
}

function updateUI() {
    const item = data[current];

    document.getElementById("review-text").innerText = item.message;
    document.getElementById("name").innerText = item.name;
    document.getElementById("avatar").src = item.avatar;
    document.getElementById("job").innerText = "Khách hàng";

    updateDots();
}

document.getElementById("nextBtn").onclick = () => {
    current = (current + 1) % data.length;
    updateUI();
};

document.getElementById("prevBtn").onclick = () => {
    current = (current - 1 + data.length) % data.length;
    updateUI();
};

function createDots() {
    const dotsContainer = document.getElementById("dots");
    dotsContainer.innerHTML = "";

    data.forEach((_, i) => {
        const dot = document.createElement("span");
        if (i === 0) dot.classList.add("active");

        dot.onclick = () => {
            current = i;
            updateUI();
        };

        dotsContainer.appendChild(dot);
    });
}

function updateDots() {
    const dots = document.querySelectorAll(".dots span");
    dots.forEach((d, i) => {
        d.classList.toggle("active", i === current);
    });
}

loadData();
