
// ==========================================
// KODA PRICE CALCULATOR
// ==========================================

// 1. Selecionando os elementos HTML

const serviceInput = document.getElementById("service");
const hoursInput = document.getElementById("hours");
const rateInput = document.getElementById("hourly-rate");
const costInput = document.getElementById("cost");
const marginInput = document.getElementById("margin");

const priceForm = document.getElementById("price-form");
const resultMessage = document.getElementById("result-message");
const quotesList = document.getElementById("quotes-list");

// 2. Recuperando orçamentos salvos

let quotes = JSON.parse(localStorage.getItem("kodaQuotes")) || [];

// 3. Formatando valores em reais

function formatCurrency(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
}

// 4. Calculando o preço

function calculatePrice(hours, rate, cost, margin) {

    const laborCost = hours * rate;

    const totalCost = laborCost + cost;

    const profit = totalCost * (margin / 100);

    const finalPrice = totalCost + profit;

    return {
        laborCost,
        totalCost,
        profit,
        finalPrice
    };
}

// 5. Salvando orçamento

function saveQuote(quote) {

    quotes.push(quote);

    localStorage.setItem("kodaQuotes", JSON.stringify(quotes));

    renderQuotes();
}

// 6. Exibindo orçamentos na tela

function renderQuotes() {

    quotesList.innerHTML = "";

    quotes.forEach((quote, index) => {

        const quoteElement = document.createElement("div");

        quoteElement.classList.add("quote-item");

        const name = document.createElement("strong");
        name.textContent = quote.service;

        const price = document.createElement("span");
        price.textContent = formatCurrency(quote.finalPrice);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", () => {
            deleteQuote(index);
        });

        quoteElement.append(name, price, deleteButton);

        quotesList.appendChild(quoteElement);
    });
}

// 7. Excluindo orçamento

function deleteQuote(index) {

    quotes.splice(index, 1);

    localStorage.setItem("kodaQuotes", JSON.stringify(quotes));

    renderQuotes();
}

// 8. Capturando envio do formulário

priceForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const service = serviceInput.value.trim();
    const hours = Number(hoursInput.value);
    const rate = Number(rateInput.value);
    const cost = Number(costInput.value);
    const margin = Number(marginInput.value);

    // Validando os dados

    if (
        !service ||
        !Number.isFinite(hours) ||
        !Number.isFinite(rate) ||
        !Number.isFinite(cost) ||
        !Number.isFinite(margin) ||
        hours <= 0 ||
        rate <= 0 ||
        cost < 0 ||
        margin < 0 ||
        margin >= 100
    ) {
        alert("Preencha os campos com valores válidos.");
        return;
    }

    // Calculando

    const result = calculatePrice(hours, rate, cost, margin);

    // Exibindo resultado

    resultMessage.innerHTML = `
        <strong>Serviço:</strong> ${service}<br>
        <strong>Custo de mão de obra:</strong> ${formatCurrency(result.laborCost)}<br>
        <strong>Custo total:</strong> ${formatCurrency(result.totalCost)}<br>
        <strong>Lucro:</strong> ${formatCurrency(result.profit)}<br>
        <strong>Preço recomendado:</strong> ${formatCurrency(result.finalPrice)}
    `;

    // Criando orçamento

    const quote = {
        id: crypto.randomUUID(),
        service,
        hours,
        rate,
        cost,
        margin,
        finalPrice: result.finalPrice
    };

    saveQuote(quote);

    priceForm.reset();
});

// 9. Inicializando aplicação

renderQuotes();

console.log("KODA Price Calculator iniciado!");
