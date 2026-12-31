const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const cards = document.querySelectorAll(".card");

function updatePricing(isYearly) {

    monthlyBtn.classList.toggle("active", !isYearly);
    yearlyBtn.classList.toggle("active", isYearly);

    monthlyBtn.setAttribute("aria-pressed", !isYearly);
    yearlyBtn.setAttribute("aria-pressed", isYearly);

    cards.forEach(function(card) {

        const price = card.querySelector(".price");
        const note = card.querySelector(".billing-note");

        const amount = isYearly
            ? card.dataset.yearly
            : card.dataset.monthly;

        price.innerHTML = `₹${amount}<span>/month</span>`;

        note.textContent = isYearly
            ? `Billed ₹${amount * 12} yearly`
            : "Billed monthly";
    });
}

monthlyBtn.addEventListener("click", function() {
    updatePricing(false);
});

yearlyBtn.addEventListener("click", function() {
    updatePricing(true);
});
