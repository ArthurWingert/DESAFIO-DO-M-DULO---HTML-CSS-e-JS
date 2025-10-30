document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("store-container");

  const produtos = [
    {
      id: 1,
      nome: "Ração Grannature Xtreme Super Premium Cães Filhote Médio e Grande",
      preco: 193.99,
      parcelas: "6x R$ 32,33 sem juros",
      imagem: "./assets/ração.webp",
      frete: "Frete grátis",
    },
    {
      id: 2,
      nome: "Ração Golden Special Cães Adultos Frango e Carne 15kg",
      preco: 149.99,
      parcelas: "6x R$ 25,00 sem juros",
      imagem: "./assets/racao3.webp",
      frete: "Frete grátis",
    },
    {
      id: 3,
      nome: "Ração Premier Pet Raças Pequenas Adultos 10kg",
      preco: 159.9,
      parcelas: "6x R$ 26,65 sem juros",
      imagem: "./assets/racaogolden.jpg",
      frete: "Frete grátis",
    },
  ];

  produtos.forEach((produto) => {
    const card = document.createElement("div");
    card.classList.add("produto-card");

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p class="preco">R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
      <p class="parcelas">${produto.parcelas}</p>
      <p class="frete">${produto.frete}</p>
      
    `;

    card.addEventListener("click", () => {
      adicionarAoCarrinho(produto);
      alert("Item adicionado ao carrinho!");
    });

    container.appendChild(card);
  });
});

function adicionarAoCarrinho(produto) {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.push(produto);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}
