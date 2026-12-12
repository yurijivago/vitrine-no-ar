const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');
const categorias = document.querySelector('#categorias');

function mostrarProdutos(produtos) {
  aviso.textContent = '';
  lista.innerHTML = '';
  produtos.forEach(function (produto) {
    lista.innerHTML += '<div class="cartao">' +
      '<img src="' + produto.image + '" alt="">' +
      '<h3>' + produto.title + '</h3>' +
      '<p>R$ ' + produto.price + '</p>' +
      '</div>';
  });
}

function mostrarCategorias(produtos) {
  const nomes = [];
  produtos.forEach(function (produto) {
    if (nomes.indexOf(produto.category) === -1) {
      nomes.push(produto.category);
    }
  });

  categorias.innerHTML = '<button class="ativo" data-categoria="">Todos</button>';
  nomes.forEach(function (nome) {
    categorias.innerHTML += '<button data-categoria="' + nome + '">' + nome + '</button>';
  });
}

function marcarBotaoAtivo(botaoClicado) {
  categorias.querySelectorAll('button').forEach(function (botao) {
    botao.classList.toggle('ativo', botao === botaoClicado);
  });
}

function buscarProdutos(categoria) {
  let endereco = '/api/produtos';
  if (categoria) {
    endereco += '?categoria=' + encodeURIComponent(categoria);
  }

  fetch(endereco)
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {
      if (!Array.isArray(dados)) {
        lista.innerHTML = '';
        aviso.textContent = dados.erro;
        return;
      }
      mostrarProdutos(dados);
      if (!categoria) {
        mostrarCategorias(dados);
      }
    });
}

categorias.addEventListener('click', function (evento) {
  const botao = evento.target.closest('button');
  if (!botao) {
    return;
  }
  marcarBotaoAtivo(botao);
  buscarProdutos(botao.dataset.categoria);
});

buscarProdutos();
