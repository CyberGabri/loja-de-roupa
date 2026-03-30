// 1. Banco de Dados de Imagens por Categoria
const produtos = {
    novidades: [
        { nome: "Casaco Estrelas Y2K", preco: "75,90", img: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mkmd10j897up19.webp" },
        { nome: "Moletom Coffee Weather", preco: "70,06", img: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mjioh5m3wyyp15.webp" },
        { nome: "Agasalho Pelúcia Feminino", preco: "76,79", img: "https://down-br.img.susercontent.com/file/06756a77c44d45db65b9bcd900f4d984.webp" },
        { nome: "Cardigan Cashmere", preco: "1.854,63", img: "https://down-br.img.susercontent.com/file/sg-11134201-8227k-mhn9144hlgjn35.webp" }
    ],
    feminino: [
        { nome: "Vestido de Inverno", preco: "120,00", img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7cl5m84qcvm96.webp" },
        { nome: "Blusa Gola Alta", preco: "89,90", img: "https://down-br.img.susercontent.com/file/06756a77c44d45db65b9bcd900f4d984.webp" }
    ],
    calcados: [
        { nome: "Bota Caterpillar Masculina", preco: "351,50", img: "https://down-br.img.susercontent.com/file/br-11134207-81zub-mkmrgh7p3uv50b.webp" },
        { nome: "Coturno Feminino Tratorado", preco: "49,99", img: "https://down-br.img.susercontent.com/file/br-11134211-7r98o-lqm6ldnh3keb0d.webp" },
        { nome: "Bota Cano Longo", preco: "131,90", img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7cl5m84qcvm96.webp" },
        { nome: "Botina Estilosa", preco: "67,50", img: "https://img.irroba.com.br/fit-in/600x600/filters:format(webp):fill(fff):quality(80)/capellib/catalog/3733-cafe-2.jpeg" }
    ],
    infantil: [
        { nome: "Conjunto Moletom Forrado Infantil", preco: "89,90", img: "http://googleusercontent.com/image_collection/image_retrieval/13464796483682091996_0" },
        { nome: "Casaco de Lã Batida Kids", preco: "115,00", img: "http://googleusercontent.com/image_collection/image_retrieval/13464796483682091996_1" },
        { nome: "Jaqueta Bomber Infantil Estampada", preco: "94,50", img: "http://googleusercontent.com/image_collection/image_retrieval/13464796483682091996_2" },
        { nome: "Conjunto Tricô Confort Kids", preco: "78,90", img: "http://googleusercontent.com/image_collection/image_retrieval/13464796483682091996_3" }
    ],

    jeans: [
        { nome: "Jaqueta Jeans com Gola de Pelúcia", preco: "189,90", img: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-ljl6p4z4n3v73d" },
        { nome: "Calça Jeans Wide Leg Lavagem Escura", preco: "129,90", img: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lkn3m5b5o4w84e" },
        { nome: "Calça Jeans Slim Masculina Premium", preco: "145,00", img: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-llm4p6c6p5x95f" },
        { nome: "Short Jeans Inverno com Meia Calça", preco: "89,90", img: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lmm5q7d7q6y06g" }
    ],

    masculino: [
        { nome: "Jaqueta Puffer Térmica Impermeável", preco: "249,90", img: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-ljl6p4z4n3v73d" },
        { nome: "Sobretudo de Lã Batida Masculino", preco: "389,00", img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7cl5m84qcvm96.webp" },
        { nome: "Blusa de Lã Tricô Gola Alta", preco: "115,00", img: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mkmd10j897up19.webp" },
        { nome: "Moletom Canguru Heavy Cotton", preco: "159,90", img: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mjioh5m3wyyp15.webp" }
    ],

};

const grade = document.getElementById('grade-principal');
const titulo = document.getElementById('titulo-categoria');
const inputBusca = document.getElementById('input-busca');

// Função para carregar produtos na tela
function carregarProdutos(categoria) {
    grade.innerHTML = ""; // Limpa a tela
    const lista = produtos[categoria] || produtos['novidades']; // Se não tiver a categoria, mostra novidades
    
    lista.forEach(item => {
        grade.innerHTML += `
            <article class="cartao-produto">
                <div class="container-imagem">
                    <img src="${item.img}" alt="${item.nome}">
                </div>
                <h3>${item.nome}</h3>
                <p class="preco">R$ ${item.preco}</p>
                <button class="botao-comprar">Comprar</button>
            </article>
        `;
    });
}

// Evento de clique nas categorias do Menu
document.querySelectorAll('#menu-categorias li').forEach(li => {
    li.addEventListener('click', function() {
        // Remove 'ativo' de todos e coloca no clicado
        document.querySelectorAll('#menu-categorias li').forEach(item => item.classList.remove('ativo'));
        this.classList.add('ativo');

        const catSelecionada = this.getAttribute('data-cat');
        titulo.innerText = this.innerText; // Muda o título da página
        carregarProdutos(catSelecionada);
    });
});

// Evento da Barra de Pesquisa
inputBusca.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const todosOsProdutos = Object.values(produtos).flat(); // Pega todos os produtos de todas as listas
    
    const filtrados = todosOsProdutos.filter(p => p.nome.toLowerCase().includes(termo));
    
    grade.innerHTML = "";
    filtrados.forEach(item => {
        grade.innerHTML += `
            <article class="cartao-produto">
                <div class="container-imagem">
                    <img src="${item.img}" alt="${item.nome}">
                </div>
                <h3>${item.nome}</h3>
                <p class="preco">R$ ${item.preco}</p>
                <button class="botao-comprar">Comprar</button>
            </article>
        `;
    });
});

// Inicializa a página com as novidades
carregarProdutos('novidades');