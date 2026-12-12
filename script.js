const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');
const categorias = document.querySelector('#categorias');

const creditos = {
  '/imgs/teclado.jpg': 'Foto: Jonathan Cutrer, CC BY 2.0, via Wikimedia Commons',
  '/imgs/mouse.jpg': 'Foto: TaurusEmerald, CC BY-SA 4.0, via Wikimedia Commons',
  '/imgs/monitor.jpg': 'Foto: Lipsbaterando, CC BY-SA 4.0, via Wikimedia Commons',
  '/imgs/suporte.jpg': 'Foto: Ben Scholzen, CC BY 2.0, via Wikimedia Commons',
  '/imgs/docking.jpg': 'Foto: Basfluax, CC BY-SA 4.0, via Wikimedia Commons',
  '/imgs/headset.jpg': 'Foto: Zephyris, CC BY-SA 3.0, via Wikimedia Commons'
};

function mostrarProdutos(produtos) {
  aviso.textContent = '';
  lista.innerHTML = '';
  lista.classList.remove('com-destaque');
  produtos.forEach(function (produto) {
    lista.innerHTML += '<div class="cartao">' +
      '<img src="' + produto.image + '" alt="' + produto.title.replace(/"/g, '&quot;') + ' - ' + (creditos[produto.image] || '') + '">' +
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

lista.addEventListener('click', function (evento) {
  const cartao = evento.target.closest('.cartao');
  if (!cartao) {
    return;
  }

  const jaEstavaEmDestaque = cartao.classList.contains('destaque');
  lista.querySelectorAll('.cartao').forEach(function (item) {
    item.classList.remove('destaque');
  });

  if (jaEstavaEmDestaque) {
    lista.classList.remove('com-destaque');
    return;
  }

  cartao.classList.add('destaque');
  lista.classList.add('com-destaque');
  cartao.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

buscarProdutos();
