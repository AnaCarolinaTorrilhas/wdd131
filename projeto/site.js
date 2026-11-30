const produtos = [
    {
        id: "acai-classico",
        nome: "Clássico da casa",
        descricao: "Açaí cremoso com banana, granola e coco ralado.",
        categoria: "classicos",
        selo: "Queridinho",
        imagem: "acai-classico.jpg",
        textoAlternativo: "Açaí coberto com rodelas de banana, granola e coco ralado"
    },
    {
        id: "acai-frutas",
        nome: "Frutas do dia",
        descricao: "Açaí cremoso com morango, banana e kiwi fresquinho.",
        categoria: "frutas",
        selo: "Fresquinho",
        imagem: "acai-com-frutas.jpg",
        textoAlternativo: "Tigela de açaí com banana, morangos e kiwi"
    },
    {
        id: "acai-crocante",
        nome: "Crocante dos sonhos",
        descricao: "Açaí com banana, granola e coco para dar textura.",
        categoria: "especiais",
        selo: "Especial",
        imagem: "acai-crocante.png",
        textoAlternativo: "Açaí com banana, granola e coco para uma cobertura crocante"
    },
    {
        id: "acai-tropical",
        nome: "Tropical",
        descricao: "Açaí com morango, banana, manga, kiwi e granola crocante.",
        categoria: "frutas",
        selo: "Levinho",
        imagem: "acai-tropical.jpg",
        textoAlternativo: "Tigela de açaí com morango, banana, manga, kiwi e granola"
    },
    {
        id: "acai-tradicional",
        nome: "Açaí tradicional",
        descricao: "Açaí cremoso servido com banana, pronto para personalizar.",
        categoria: "classicos",
        selo: "Monte o seu",
        imagem: "acai-tradicional.jpg",
        textoAlternativo: "Tigela de açaí cremoso coberta com rodelas de banana"
    },
    {
        id: "acai-my-dream",
        nome: "My Dream",
        descricao: "Açaí servido com banana, morango e kiwi, uma mistura da casa.",
        categoria: "especiais",
        selo: "Da casa",
        imagem: "acai-com-frutas.jpg",
        textoAlternativo: "Tigela de açaí com banana, morangos e kiwi"
    }
];

const categoryFilter = document.querySelector("#category-filter");
const menuContainer = document.querySelector("[data-menu-products]");
const featuredContainer = document.querySelector("[data-featured-products]");
const cartStatus = document.querySelector("[data-cart-status]");
const cartCountElements = document.querySelectorAll("[data-cart-count]");
const cartContainer = document.querySelector("[data-cart-items]");
const cartSummary = document.querySelector("[data-cart-summary]");

function getSavedCart() {
    const savedCart = localStorage.getItem("myDreamCart");
    return savedCart ? JSON.parse(savedCart) : {};
}

function getCartQuantity(cart, productId) {
    const quantity = Number(cart[productId]);
    return Number.isInteger(quantity) && quantity > 0 ? quantity : 0;
}

function setCartStatus(message) {
    if (cartStatus) {
        cartStatus.textContent = message;
    }
}

function updateCartCount() {
    const cart = getSavedCart();
    const itemCount = produtos.reduce(
        (total, product) => total + getCartQuantity(cart, product.id),
        0
    );

    cartCountElements.forEach((element) => {
        element.textContent = `${itemCount}`;
        element.setAttribute("aria-label", `${itemCount} ${itemCount === 1 ? "item" : "itens"} na sacola`);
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

function createCartItem(product, quantity) {
    return `
        <article class="cart-item">
            <div class="cart-item-details">
                <h3>${product.nome}</h3>
                <p>${product.descricao}</p>
            </div>
            <div class="cart-item-controls">
                <div class="cart-quantity" role="group" aria-label="Quantidade de ${product.nome}">
                    <button class="quantity-button" type="button" data-cart-decrease="${product.id}" aria-label="Diminuir quantidade de ${product.nome}" ${quantity === 1 ? "disabled" : ""}>-</button>
                    <output aria-label="Quantidade: ${quantity}">${quantity}</output>
                    <button class="quantity-button" type="button" data-cart-increase="${product.id}" aria-label="Aumentar quantidade de ${product.nome}">+</button>
                </div>
                <button class="cart-remove" type="button" data-cart-remove="${product.id}">Remover</button>
            </div>
        </article>
    `;
}

function renderCart() {
    if (!cartContainer) {
        return;
    }

    const cart = getSavedCart();
    const items = produtos.filter((product) => getCartQuantity(cart, product.id) > 0);
    const itemCount = items.reduce(
        (total, product) => total + getCartQuantity(cart, product.id),
        0
    );

    if (cartSummary) {
        cartSummary.textContent = `${itemCount} ${itemCount === 1 ? "item" : "itens"} na sacola`;
    }

    if (items.length === 0) {
        cartContainer.innerHTML = `
            <p class="cart-empty">Sua sacola está vazia. <a href="#cardapio">Explore o cardápio</a>.</p>
        `;
        return;
    }

    cartContainer.innerHTML = `${items.map((product) =>
        createCartItem(product, getCartQuantity(cart, product.id))
    ).join("")}`;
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
        setCartStatus("Não foi possível adicionar esse produto. Atualize a página e tente novamente.");
        return;
    }

    const cart = getSavedCart();
    cart[product.id] = getCartQuantity(cart, product.id) + 1;
    localStorage.setItem("myDreamCart", JSON.stringify(cart));
    setCartStatus(`${product.nome} foi adicionado à sua sacola. Consulte valores pelo WhatsApp.`);
    updateCartCount();
    renderCart();
}

function handleProductClick(event) {
    const addButton = event.target.closest("[data-add-product]");

    if (!addButton) {
        return;
    }

    addProductToCart(addButton.dataset.addProduct);
}

function handleCartClick(event) {
    const button = event.target.closest("[data-cart-increase], [data-cart-decrease], [data-cart-remove]");

    if (!button) {
        return;
    }

    const productId = button.dataset.cartIncrease || button.dataset.cartDecrease || button.dataset.cartRemove;
    const product = produtos.find((item) => item.id === productId);

    if (!product) {
        setCartStatus("Não foi possível atualizar esse item. Atualize a página e tente novamente.");
        return;
    }

    const cart = getSavedCart();
    const quantity = getCartQuantity(cart, product.id);

    if (button.hasAttribute("data-cart-remove")) {
        delete cart[product.id];
        setCartStatus(`${product.nome} foi removido da sua sacola.`);
    } else if (button.hasAttribute("data-cart-increase")) {
        cart[product.id] = quantity + 1;
        setCartStatus(`Quantidade de ${product.nome} atualizada.`);
    } else if (quantity > 1) {
        cart[product.id] = quantity - 1;
        setCartStatus(`Quantidade de ${product.nome} atualizada.`);
    } else {
        return;
    }

    localStorage.setItem("myDreamCart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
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

if (cartContainer) {
    cartContainer.addEventListener("click", handleCartClick);
}

renderFeaturedProducts();
renderMenuProducts();
updateCartCount();
renderCart();
setCurrentYear();
