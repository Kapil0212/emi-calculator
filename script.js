
const form = document.getElementById("emi-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const principal = Number(document.getElementById("amount").value);
    const annualRate = Number(document.getElementById("rate").value);
    const years = Number(document.getElementById("tenure").value);

    // Validate user inputs
    if (principal <= 0 || annualRate < 0 || years <= 0) {
        alert("Please enter valid loan details.");
        return;
    }

    // Convert annual interest rate into monthly rate
    const monthlyRate = annualRate / 12 / 100;

    // Convert years into months
    const months = years * 12;

    let emi;

    // Calculate EMI
    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);

        emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    // Calculate total payment and interest
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Format values in Indian currency
    function formatCurrency(amount) {
        return amount.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });
    }

    // Display results
    document.getElementById("emi").textContent = formatCurrency(emi);

    document.getElementById("interest").textContent =
        formatCurrency(totalInterest);

    document.getElementById("total").textContent =
        formatCurrency(totalPayment);
});
