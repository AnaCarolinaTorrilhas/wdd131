function incrementReviewCount() {
    const savedCount = Number(localStorage.getItem("avaliacoesConcluidas") ?? "0");
    const reviewCount = savedCount + 1;

    localStorage.setItem("avaliacoesConcluidas", `${reviewCount}`);
    document.querySelector("#contador-avaliacoes").textContent = `${reviewCount}`;
}

function showFooterDates() {
    const currentYear = document.querySelector("#ano-atual");
    const lastModified = document.querySelector("#ultima-modificacao");

    if (currentYear && lastModified) {
        currentYear.textContent = `${new Date().getFullYear()}`;
        lastModified.textContent = `${new Date(document.lastModified).toLocaleString("pt-BR")}`;
    }
}

incrementReviewCount();
showFooterDates();
