const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: 'https://placehold.co/300x300?text=Caneca'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: 'https://placehold.co/300x300?text=Camiseta'
  },
  {
    id: 3,
    title: 'Cuscuzeira',
    price: 20,
    image: 'https://placehold.co/300x300?text=Camiseta'
  },
  {
    id: 4,
    title: 'Mousepad Código Limpo',
    price: 49.9,
    image: 'https://placehold.co/300x300?text=Mousepad'
  },
  {
    id: 5,
    title: 'Garrafa Squeeze Debug',
    price: 44.9,
    image: 'https://placehold.co/300x300?text=Garrafa'
  },
  {
    id: 6,
    title: 'Moletom Dev Mode',
    price: 149.9,
    image: 'https://placehold.co/300x300?text=Moletom'
  }
];

export function GET(request) {
  const id = new URL(request.url).searchParams.get('id');

  if (id === null) {
    return Response.json(produtos);
  }

  const produto = produtos.find(function (p) {
    let meuretorno = p.id;
    console.log(meuretorno);
    return meuretorno === Number(id);
  });

  if (!produto) {
    return Response.json({ erro: 'Produto não encontrado' }, { status: 404 });
  }

  return Response.json(produto);
}