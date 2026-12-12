import { produtos } from '../dados/produtos.js';

export function GET(request) {
  const parametros = new URL(request.url).searchParams;
  const id = parametros.get('id');
  const categoria = parametros.get('categoria');

  if (id !== null) {
    const produto = produtos.find(function (p) {
      return p.id === Number(id);
    });

    if (!produto) {
      return Response.json({ erro: 'Produto não encontrado' }, { status: 404 });
    }

    return Response.json(produto);
  }

  if (categoria !== null) {
    const daCategoria = produtos.filter(function (p) {
      return p.category.toLowerCase() === categoria.toLowerCase();
    });

    if (daCategoria.length === 0) {
      return Response.json({ erro: 'Nenhum produto encontrado nesta categoria' }, { status: 404 });
    }

    return Response.json(daCategoria);
  }

  return Response.json(produtos);
}
