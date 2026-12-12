import { produtos } from '../dados/produtos.js';

export function GET(request) {
  const id = new URL(request.url).searchParams.get('id');

  if (id === null) {
    return Response.json(produtos);
  }

  const produto = produtos.find(function (p) {
    return p.id === Number(id);
  });

  if (!produto) {
    return Response.json({ erro: 'Produto não encontrado' }, { status: 404 });
  }

  return Response.json(produto);
}