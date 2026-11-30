const visitDate = document.querySelector("#data-visita");

const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

const productSelect = document.querySelector("#produto");
const productOptions = produtos.map((product) =>
    `<option value="${product.id}">${product.nome}</option>`
);

productSelect.insertAdjacentHTML("beforeend", `${productOptions.join("")}`);

if (visitDate) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);

    visitDate.max = localDate;
}

const currentYear = document.querySelector("#ano-atual");
const lastModified = document.querySelector("#ultima-modificacao");

if (currentYear && lastModified) {
    currentYear.textContent = `${new Date().getFullYear()}`;
    lastModified.textContent = `${new Date(document.lastModified).toLocaleString("pt-BR")}`;
}
