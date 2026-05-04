// ==============================
// SMOOTH SCROLL (SAFE)
// ==============================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ==============================
// BUTTON CLICK ANIMATION
// ==============================
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 150);
    });
});

// ==============================
// FADE-IN ON SCROLL
// ==============================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll("section").forEach(section => {
    section.style.opacity = 0;
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.6s ease";
    observer.observe(section);
});

// ==============================
// FOOTER YEAR AUTO UPDATE
// ==============================
const timeEl = document.querySelector("time");
if (timeEl) {
    timeEl.textContent = new Date().getFullYear();
}

// ==============================
// CURRENCY CONVERTER (BACKEND)
// ==============================

const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");

// Currency list
const currencies = [
    "USD","INR","EUR","GBP","JPY","AUD","CAD","CNY","CHF","SGD"
];

// Populate dropdowns
if (fromCurrency && toCurrency) {
    currencies.forEach(currency => {
        const option1 = document.createElement("option");
        const option2 = document.createElement("option");

        option1.value = option2.value = currency;
        option1.text = option2.text = currency;

        fromCurrency.add(option1);
        toCurrency.add(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
}

// ==============================
// CONVERT USING BACKEND
// ==============================
if (convertBtn) {
    convertBtn.addEventListener("click", async () => {

        if (!amount || !amount.value || amount.value <= 0) {
            if (result) result.innerText = "Please enter a valid amount";
            return;
        }

        if (result) result.innerText = "Converting...";

        try {
            const response = await fetch("http://localhost:3000/convert", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amount.value,
                    from: fromCurrency.value,
                    to: toCurrency.value
                })
            });

            const data = await response.json();

            if (data.error) {
                result.innerText = "Conversion failed";
                return;
            }

            // Format result (backend already precise)
            const formatted = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 6
            }).format(data.result);

            result.innerText =
                `${data.amount} ${data.from} = ${formatted} ${data.to}`;

        } catch (error) {
            if (result) result.innerText = "Server error (is backend running?)";
            console.error(error);
        }
    });
}

// ==============================
// SWAP
// ==============================
if (swapBtn) {
    swapBtn.addEventListener("click", () => {
        if (fromCurrency && toCurrency) {
            const temp = fromCurrency.value;
            fromCurrency.value = toCurrency.value;
            toCurrency.value = temp;
        }
    });
}