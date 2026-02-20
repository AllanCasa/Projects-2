const books = [
    { title: "O Guardião do Tempo", price: 49.90, cover: "https://picsum.photos/200/300?random=1", summary: "Uma jornada através dos séculos para corrigir erros do passado." },
    { title: "Sombras do Amanhã", price: 39.90, cover: "https://picsum.photos/200/300?random=2", summary: "Um suspense futurista onde nada é o que parece." },
    { title: "Códigos do Silêncio", price: 59.90, oldPrice: 79.90, cover: "https://picsum.photos/200/300?random=3", summary: "Um hacker descobre segredos que podem mudar o mundo." },
    { title: "Além do Horizonte", price: 44.90, cover: "https://picsum.photos/200/300?random=4", summary: "Exploração espacial e conflitos entre colônias humanas." },
    { title: "As Crônicas de Valoren", price: 89.90, oldPrice: 119.90, cover: "https://picsum.photos/200/300?random=5", summary: "Fantasia épica com reinos, dragões e heróis improváveis." },
    { title: "O Último Refúgio", price: 29.90, cover: "https://picsum.photos/200/300?random=6", summary: "Sobreviventes buscam abrigo após o colapso da sociedade." },
    { title: "Entre Dois Mundos", price: 34.90, cover: "https://picsum.photos/200/300?random=7", summary: "Uma jovem descobre portais secretos para outra realidade." },
    { title: "Segredos da Mente", price: 39.90, oldPrice: 59.90, cover: "https://picsum.photos/200/300?random=8", summary: "Mistérios psicológicos e memórias apagadas." },
    { title: "Labirinto de Vidro", price: 54.90, cover: "https://picsum.photos/200/300?random=9", summary: "Um detetive enfrenta um assassino genial." },
    { title: "Aurora Negra", price: 47.90, cover: "https://picsum.photos/200/300?random=10", summary: "Fenômenos cósmicos ameaçam a Terra." },
  
    { title: "A Cidade Submersa", price: 42.90, cover: "https://picsum.photos/200/300?random=11", summary: "Ruínas subaquáticas escondem um segredo ancestral." },
    { title: "Chamas da Rebelião", price: 62.90, oldPrice: 79.90, cover: "https://picsum.photos/200/300?random=12", summary: "Uma revolução nasce nas sombras do império." },
    { title: "Fragmentos do Caos", price: 36.90, cover: "https://picsum.photos/200/300?random=13", summary: "Relatos de um mundo após uma grande guerra." },
    { title: "O Eco do Abismo", price: 58.90, cover: "https://picsum.photos/200/300?random=14", summary: "Uma expedição ao fundo da Terra." },
    { title: "Herança Estelar", price: 49.90, cover: "https://picsum.photos/200/300?random=15", summary: "Poderes despertam em uma colônia espacial." },
    { title: "A Biblioteca Proibida", price: 45.90, cover: "https://picsum.photos/200/300?random=16", summary: "Livros que nunca deveriam ser lidos." },
    { title: "Véu de Fumaça", price: 31.90, cover: "https://picsum.photos/200/300?random=17", summary: "Conspirações políticas em uma metrópole futurista." },
    { title: "O Coração da Tempestade", price: 67.90, oldPrice: 89.90, cover: "https://picsum.photos/200/300?random=18", summary: "Uma missão em meio a uma guerra interplanetária." },
    { title: "Caminhos de Aço", price: 41.90, cover: "https://picsum.photos/200/300?random=19", summary: "Sobrevivência em cidades dominadas por gangues." },
    { title: "A Última Profecia", price: 52.90, cover: "https://picsum.photos/200/300?random=20", summary: "Uma profecia antiga ameaça o equilíbrio do mundo." },
  
    { title: "Ventos do Norte", price: 35.90, cover: "https://picsum.photos/200/300?random=21", summary: "Uma aventura em terras geladas." },
    { title: "Sombras da Coroa", price: 48.90, cover: "https://picsum.photos/200/300?random=22", summary: "Intrigas políticas em um reino decadente." },
    { title: "A Marca do Exilado", price: 39.90, cover: "https://picsum.photos/200/300?random=23", summary: "Um herói banido tenta salvar seu povo." },
    { title: "Horizonte Vermelho", price: 46.90, cover: "https://picsum.photos/200/300?random=24", summary: "Colonização de um planeta hostil." },
    { title: "O Jardim das Cinzas", price: 33.90, cover: "https://picsum.photos/200/300?random=25", summary: "Mistério em uma cidade abandonada." },
    { title: "As Torres do Crepúsculo", price: 69.90, oldPrice: 99.90, cover: "https://picsum.photos/200/300?random=26", summary: "Uma guerra mágica entre reinos." },
    { title: "Ecos da Eternidade", price: 57.90, cover: "https://picsum.photos/200/300?random=27", summary: "Vidas conectadas através do tempo." },
    { title: "O Arquivo Zero", price: 44.90, cover: "https://picsum.photos/200/300?random=28", summary: "Segredos do governo vêm à tona." },
    { title: "Caminho das Estrelas", price: 61.90, cover: "https://picsum.photos/200/300?random=29", summary: "Uma jornada para salvar um sistema solar." },
    { title: "O Último Código", price: 38.90, cover: "https://picsum.photos/200/300?random=30", summary: "Um programador precisa impedir um colapso digital." }
  ];
  
  const bookList = document.getElementById("bookList");
  
  books.forEach(book => {
    const div = document.createElement("div");
    div.classList.add("book");
  
    const discount = book.oldPrice
      ? `<p class="old-price">R$ ${book.oldPrice.toFixed(2)}</p>
         <p class="discount">Oferta!</p>`
      : "";
  
    div.innerHTML = `
      <img src="${book.cover}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.summary}</p>
      ${discount}
      <p class="price">R$ ${book.price.toFixed(2)}</p>
    `;
  
    bookList.appendChild(div);
  });