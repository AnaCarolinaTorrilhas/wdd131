const produtos = [
    {
        id: "acai-classico",
        nome: "Clássico da casa",
        descricao: "Açaí cremoso com banana, granola e coco ralado.",
        categoria: "classicos",
        selo: "Queridinho",
        imagem: "acai-banana-granola.jpg",
        textoAlternativo: "Açaí coberto com rodelas de banana, granola e coco ralado"
    },
    {
        id: "acai-frutas",
        nome: "Frutas do dia",
        descricao: "Açaí com manga, frutas vermelhas e coco fresco.",
        categoria: "frutas",
        selo: "Fresquinho",
        imagem: "acai-com-frutas.jpg",
        textoAlternativo: "Tigela de açaí com manga, frutas vermelhas e coco"
    },
    {
        id: "acai-crocante",
        nome: "Crocante dos sonhos",
        descricao: "Açaí com banana, granola e coco para dar textura.",
        categoria: "especiais",
        selo: "Especial",
        imagem: "acai-banana-granola.jpg",
        textoAlternativo: "Açaí com banana, granola e coco para uma cobertura crocante"
    },
    {
        id: "acai-tropical",
        nome: "Tropical",
        descricao: "Açaí com manga e frutas vermelhas, inspirado nos sabores tropicais.",
        categoria: "frutas",
        selo: "Levinho",
        imagem: "acai-com-frutas.jpg",
        textoAlternativo: "Açaí com frutas coloridas, manga, frutas vermelhas e coco"
    },
    {
        id: "acai-tradicional",
        nome: "Açaí tradicional",
        descricao: "Açaí cremoso servido com banana, pronto para personalizar.",
        categoria: "classicos",
        selo: "Monte o seu",
        imagem: "acai-real.jpg",
        textoAlternativo: "Tigela de açaí com banana fatiada"
    },
    {
        id: "acai-my-dream",
        nome: "My Dream",
        descricao: "Açaí com frutas coloridas, coco e acompanhamentos da casa.",
        categoria: "especiais",
        selo: "Da casa",
        imagem: "acai-com-frutas.jpg",
        textoAlternativo: "Tigela de açaí com manga, frutas vermelhas e coco"
    }
];

const categoryFilter = document.querySelector("#category-filter");
const menuContainer = document.querySelector("[data-menu-products]");
const featuredContainer = document.querySelector("[data-featured-products]");
const cartStatus = document.querySelector("[data-cart-status]");
const cartCountElements = document.querySelectorAll("[data-cart-count]");

function getSavedCart() {
    const savedCart = localStorage.getItem("myDreamCart");
    return savedCart ? JSON.parse(savedCart) : {};
}

function updateCartCount() {
    const cart = getSavedCart();
    const itemCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

    cartCountElements.forEach((element) => {
        element.textContent = `${itemCount}`;
        element.setAttribute("aria-label", `${itemCount} itens na sacola`);
    });
}

function createProductCard(product) {
    return `
        <article class="product-card">
            <img class="product-art" src="../imagens/${product.imagem}" alt="${product.textoAlternativo}" width="960" height="640" loading="lazy" decoding="async">
            <div class="product-details">
                <p class="product-tag">${product.selo}</p>
                <h3>${product.nome}</h3>
                <p>${product.descricao}</p>
                <button class="button add-button" type="button" data-add-product="${product.id}">Adicionar à sacola</button>
            </div>
        </article>
    `;
}

function renderProductList(container, list) {
    if (!container) {
        return;
    }

    if (list.length === 0) {
        container.innerHTML = `<p class="empty-state">Não encontramos opções nesta categoria.</p>`;
        return;
    }

    container.innerHTML = `${list.map((product) => createProductCard(product)).join("")}`;
}

function renderFeaturedProducts() {
    const featuredProducts = produtos.filter((product) => product.categoria !== "classicos").slice(0, 3);
    renderProductList(featuredContainer, featuredProducts);
}

function renderMenuProducts() {
    if (!menuContainer) {
        return;
    }

    const selectedCategory = categoryFilter.value;
    const matchingProducts = produtos.filter((product) =>
        selectedCategory === "todos" || product.categoria === selectedCategory
    );

    renderProductList(menuContainer, matchingProducts);
    document.querySelector("[data-results-count]").textContent =
        `${matchingProducts.length} combinações para descobrir`;
}

function addProductToCart(productId) {
    const product = produtos.find((item) => item.id === productId);

    if (!product) {
        cartStatus.textContent = "Não foi possível adicionar esse produto. Atualize a página e tente novamente.";
        return;
    }

    const cart = getSavedCart();
    cart[product.id] = (cart[product.id] || 0) + 1;
    localStorage.setItem("myDreamCart", JSON.stringify(cart));
    cartStatus.textContent = `${product.nome} foi adicionado à sua sacola. Consulte valores pelo WhatsApp.`;
    updateCartCount();
}

function handleProductClick(event) {
    const addButton = event.target.closest("[data-add-product]");

    if (!addButton) {
        return;
    }

    addProductToCart(addButton.dataset.addProduct);
}

function setCurrentYear() {
    const yearElement = document.querySelector("[data-current-year]");

    if (yearElement) {
        yearElement.textContent = `${new Date().getFullYear()}`;
    }
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", renderMenuProducts);
}

if (menuContainer) {
    menuContainer.addEventListener("click", handleProductClick);
}

if (featuredContainer) {
    featuredContainer.addEventListener("click", handleProductClick);
}

renderFeaturedProducts();
renderMenuProducts();
updateCartCount();
setCurrentYear();
