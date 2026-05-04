// ==============================
// UI FEATURES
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

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 150);
    });
});

// ==============================
// ELEMENTS
// ==============================
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");

// ==============================
// CURRENCIES
// ==============================
const currencies = [
    "USD","INR","EUR","GBP","JPY","AUD","CAD","CNY","CHF","SGD"
];

if (fromCurrency && toCurrency) {
    currencies.forEach(currency => {
        const opt1 = document.createElement("option");
        const opt2 = document.createElement("option");

        opt1.value = opt2.value = currency;
        opt1.text = opt2.text = currency;

        fromCurrency.add(opt1);
        toCurrency.add(opt2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
}

// ==============================
// CONVERT (BACKEND CALL)
// ==============================
if (convertBtn) {
    convertBtn.addEventListener("click", async () => {

        if (!amount.value || amount.value <= 0) {
            result.innerText = "Enter valid amount";
            return;
        }

        result.innerText = "Converting...";

        try {
            const res = await fetch("/convert", {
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

            const data = await res.json();

            if (data.error) {
                result.innerText = "Conversion failed";
                return;
            }

            const formatted = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 6
            }).format(data.result);

            result.innerText =
                `${data.amount} ${data.from} = ${formatted} ${data.to}`;

        } catch (err) {
            console.error(err);
            result.innerText = "Server error";
        }
    });
}

// ==============================
// SWAP
// ==============================
if (swapBtn) {
    swapBtn.addEventListener("click", () => {
        const temp = fromCurrency.value;
        fromCurrency.value = toCurrency.value;
        toCurrency.value = temp;
    });
}