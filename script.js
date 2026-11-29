// Conteúdo das salas do MuseDelas. Cada sala mantém a navegação do museu original.
const salas = [
  {
    nome: "Física e Química",
    descricao: "Pesquisadoras cujas descobertas mudaram a compreensão da matéria, da energia e do universo.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marie_Curie_c1920.jpg",
    exposicoes: [
      ["Marie Curie", "Pioneira no estudo da radioatividade, descobriu, com Pierre Curie, o polônio e o rádio. Foi a primeira pessoa a receber dois Prêmios Nobel em áreas científicas diferentes.", "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marie_Curie_c1920.jpg"],
      ["Chien-Shiung Wu", "Física experimental que realizou o experimento decisivo que demonstrou a violação da conservação da paridade na interação fraca.", "https://upload.wikimedia.org/wikipedia/commons/e/e6/Chien-Shiung_Wu_%281912-1997%29_in_1958.jpg"],
      ["Lise Meitner", "Física que contribuiu decisivamente para a explicação teórica da fissão nuclear, ao lado de Otto Frisch.", "https://upload.wikimedia.org/wikipedia/commons/7/7b/Lise_Meitner_NatGeo.jpg"]
    ]
  },
  {
    nome: "Matemática e Computação",
    descricao: "Mulheres que abriram caminhos na matemática, nos algoritmos e na programação.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
    exposicoes: [
      ["Ada Lovelace", "Escreveu notas sobre a Máquina Analítica de Charles Babbage, incluindo um algoritmo frequentemente considerado o primeiro programa de computador publicado.", "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg"],
      ["Katherine Johnson", "Matemática da NASA que calculou trajetórias fundamentais para missões espaciais, incluindo voos tripulados do programa Mercury.", "https://upload.wikimedia.org/wikipedia/commons/6/62/Katherine_Johnson_at_NASA%2C_in_1966.jpg"],
      ["Grace Hopper", "Cientista da computação que ajudou a desenvolver compiladores e foi uma das figuras centrais na popularização das linguagens de programação de alto nível.", "https://upload.wikimedia.org/wikipedia/commons/a/ad/Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg"]
    ]
  },
  {
    nome: "Biologia e Medicina",
    descricao: "Cientistas cujas pesquisas ampliaram o conhecimento sobre a vida e a saúde.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/9/97/Rosalind_Franklin.jpg",
    exposicoes: [
      ["Rosalind Franklin", "Sua pesquisa com difração de raios X produziu evidências essenciais para a compreensão da estrutura do DNA.", "https://upload.wikimedia.org/wikipedia/commons/9/97/Rosalind_Franklin.jpg"],
      ["Tu Youyou", "Pesquisadora chinesa que liderou trabalhos que levaram à descoberta da artemisinina, substância decisiva para o tratamento da malária.", "https://upload.wikimedia.org/wikipedia/commons/1/1d/Tu_Youyou_5012-2015.jpg"],
      ["Jane Goodall", "Primatóloga reconhecida por décadas de observação de chimpanzés em seu habitat, transformando o estudo do comportamento animal.", "https://upload.wikimedia.org/wikipedia/commons/c/cc/Jane_Goodall_2015.jpg"]
    ]
  },
  {
    nome: "Astronomia e Espaço",
    descricao: "Mulheres que ajudaram a desvendar as estrelas, as galáxias e o cosmos.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Vera_Rubin.jpg",
    exposicoes: [
      ["Vera Rubin", "Suas medições da rotação de galáxias forneceram importantes evidências observacionais da existência de matéria escura.", "https://upload.wikimedia.org/wikipedia/commons/6/6c/Vera_Rubin.jpg"],
      ["Cecilia Payne-Gaposchkin", "Demonstrou que as estrelas são compostas principalmente de hidrogênio e hélio, revolucionando a astrofísica.", "https://upload.wikimedia.org/wikipedia/commons/1/14/Cecilia_Payne-Gaposchkin.jpg"],
      ["Henrietta Swan Leavitt", "Descobriu a relação entre período e luminosidade das estrelas cefeidas, fundamental para medir distâncias no universo.", "https://upload.wikimedia.org/wikipedia/commons/0/0c/Henrietta_Swan_Leavitt.jpg"]
    ]
  },
  {
    nome: "Ciência no Brasil",
    descricao: "Pesquisadoras brasileiras que marcaram a história da ciência e da tecnologia.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/2/28/Bertha_Lutz_1925.jpg",
    exposicoes: [
      ["Bertha Lutz", "Bióloga, pesquisadora do Museu Nacional e defensora dos direitos das mulheres no Brasil, contribuiu para estudos de zoologia e para a participação feminina na vida pública.", "https://upload.wikimedia.org/wikipedia/commons/2/28/Bertha_Lutz_1925.jpg"],
      ["Johanna Döbereiner", "Agrônoma de origem tcheca naturalizada brasileira, destacou-se pelo estudo de bactérias fixadoras de nitrogênio e suas aplicações na agricultura.", "https://upload.wikimedia.org/wikipedia/commons/b/b0/Johanna-D%C3%B6bereiner.jpg"],
      ["Nise da Silveira", "Médica psiquiatra brasileira que questionou práticas agressivas de tratamento e valorizou atividades expressivas e o cuidado humanizado em saúde mental.", "https://upload.wikimedia.org/wikipedia/commons/7/71/Nise_da_Silveira.jpg"]
    ]
  },
  {
    nome: "Inovação e Descobertas",
    descricao: "Ideias e pesquisas que abriram novas possibilidades para a ciência moderna.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Hedy_Lamarr_in_The_Heavenly_Body_1944.jpg",
    exposicoes: [
      ["Hedy Lamarr", "Inventora e atriz que, com George Antheil, patenteou um sistema de comunicação por salto de frequência, precursor de técnicas usadas em telecomunicações.", "https://upload.wikimedia.org/wikipedia/commons/d/d8/Hedy_Lamarr_in_The_Heavenly_Body_1944.jpg"],
      ["Stephanie Kwolek", "Química que descobriu a fibra sintética de alta resistência conhecida como Kevlar, utilizada em diversas aplicações industriais e de proteção.", "https://upload.wikimedia.org/wikipedia/commons/3/31/Stephanie_Kwolek.jpg"],
      ["Jennifer Doudna", "Bioquímica que, com Emmanuelle Charpentier, desenvolveu uma ferramenta de edição genética baseada em CRISPR-Cas9, transformando a biologia molecular.", "https://upload.wikimedia.org/wikipedia/commons/0/0f/Jennifer_Doudna_2015.jpg"]
    ]
  }
];

// A imagem alternativa é consultada apenas se a referência principal falhar.
const aliases = {"Chien-Shiung Wu":"Chien-Shiung Wu", "Johanna Döbereiner":"Johanna Döbereiner"};
function configurarImagem(img, url, nome) {
  img.alt = "Retrato de " + nome;
  img.loading = "lazy";
  let etapa = 0;
  img.onerror = async () => {
    if (etapa++ > 0) { img.onerror = null; img.src = "images/retrato-indisponivel.svg"; img.alt = "Retrato indisponível de " + nome; return; }
    try {
      const titulo = encodeURIComponent(aliases[nome] || nome);
      const resposta = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=700&redirects=1&format=json&origin=*&titles=${titulo}`);
      const dados = await resposta.json();
      const foto = Object.values(dados.query.pages)[0]?.thumbnail?.source;
      if (!foto) throw new Error("Sem imagem");
      img.src = foto;
    } catch { img.onerror = null; img.src = "images/retrato-indisponivel.svg"; img.alt = "Retrato indisponível de " + nome; }
  };
  img.src = url;
}

const roomsContainer = document.getElementById("rooms");
const lobby = document.getElementById("lobby");
const roomView = document.getElementById("room-view");
const roomLabel = document.getElementById("room-label");
const roomTitle = document.getElementById("room-title");
const roomDescription = document.getElementById("room-description");
const exhibitsContainer = document.getElementById("exhibits");

salas.forEach((sala, indice) => {
  const card = document.createElement("button");
  card.className = "room-card";
  card.type = "button";

  const img = document.createElement("img");
  configurarImagem(img, sala.imagem, sala.exposicoes[0][0]);

  const info = document.createElement("div");
  const label = document.createElement("small");
  label.textContent = "Sala " + String(indice + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = sala.nome;

  const description = document.createElement("p");
  description.textContent = sala.descricao;

  const action = document.createElement("span");
  action.className = "card-action";
  action.textContent = "Entrar na sala →";
  info.append(label, title, description, action);
  card.append(img, info);
  card.addEventListener("click", () => abrirSala(indice));
  roomsContainer.appendChild(card);
});

function abrirSala(indice) {
  const sala = salas[indice];
  roomLabel.textContent = "Sala " + String(indice + 1).padStart(2, "0");
  roomTitle.textContent = sala.nome;
  roomDescription.textContent = sala.descricao;
  exhibitsContainer.replaceChildren();

  sala.exposicoes.forEach((exposicao) => {
    const article = document.createElement("article");
    article.className = "exhibit";

    const img = document.createElement("img");
    configurarImagem(img, exposicao[2], exposicao[0]);

    const title = document.createElement("h3");
    title.textContent = exposicao[0];

    const text = document.createElement("p");
    text.textContent = exposicao[1];

    const fonte = document.createElement("a");
    fonte.className = "image-source";
    fonte.href = "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=" + encodeURIComponent(exposicao[0]);
    fonte.textContent = "Acervo de imagens ↗";
    fonte.target = "_blank"; fonte.rel = "noopener noreferrer";
    article.append(img, title, text, fonte);
    exhibitsContainer.appendChild(article);
  });

  document.querySelector(".hero").hidden = true;
  lobby.classList.add("hidden");
  roomView.classList.add("active");
  roomTitle.focus({preventScroll:true});
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("back-button").addEventListener("click", () => {
  document.querySelector(".hero").hidden = false;
  roomView.classList.remove("active");
  lobby.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
