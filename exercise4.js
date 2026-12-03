function exercicio01 () {
    const celular = {
          marca: "Samsung",
          modelo: "Galaxy A15",
          preco: 1200
    }
    console.log(celular.marca)
    console.log(celular.modelo)
    console.log(celular.preco)
    console.log(`Celular ${celular.marca} ${celular.modelo} custa ${celular.preco}`)
}
function exercicio02 () {
    const aluno = { nome: "Ana", curso: "JavaScript", turma: 33 };
    console.log(aluno.nome)
    console.log(aluno["curso"])
    console.log(`${aluno.nome} estuda ${aluno.curso} na turma ${aluno.turma}`)
    console.log(typeof aluno)
    console.log(typeof aluno.nome)
    console.log(typeof aluno.turma)
}
function exercicio03 () {
    const jogo = { nome: "Dominó", jogadores: 2 };
    jogo.jogadores=4
    jogo.duracao="30 minutos"
    console.log(jogo)

    console.log(jogo.preco)
    // O código logo acima busca mostrar no console uma propriedade, preco, dentro de um objeto, jogo,
    // porém a propriedade não está definida no objeto, portanto o que aparecerá no console é undefined(indefinida)
}
function exercicio04 () {
    const aluno = { nome: "Bruno", nota1: 7, nota2: 8 };
    console.log(`Média de ${aluno.nome}: ${(aluno.nota1+aluno.nota2)/2}`)
    aluno.nota2=10
    console.log(`Média de ${aluno.nome}: ${(aluno.nota1+aluno.nota2)/2}`)
}
function exercicio05 () {
    const lanche = { nome: "X-Salada", preco: 18 };

    let aviso = `${lanche.nome} custa R$ ${lanche.preco}`;
    lanche.preco = 22;

    aviso= `${lanche.nome} custa R$ ${lanche.preco}`; // } Correção

    console.log(aviso);
    // O código logo acima cria uma variavel aviso que é uma template string com alguns valores atribuidos ao objeto lanche,
    // após isso há uma mudança desse valor porém como a variavel foi criada antes da mudança,
    // portanto o lanche.preco continuará sendo igual a 18 no aviso
}
function exercicio06 () {
    const cardapio = [
  { nome: "Hambúrguer", preco: 20 },
  { nome: "Batata",     preco: 12 },
];
    // Escopo da pizza
    const pizza = cardapio.find((item) => item.nome === "Pizza");
    if (pizza===undefined) {
        console.log("Pizza não está no cardapio")
    } else {
        console.log(`Pizza custa ${pizza.preco}`);
    }
    // Escopo da batata
    const batata = cardapio.find((item) => item.nome === "Batata");
    if (batata===undefined) {
        console.log("Batata não está no cardapio")
    } else {
        console.log(`Batata custa ${batata.preco}`);
    }
}
function exercicio07 () {
    const amigos = [
    { nome: "Carla",  idade: 19 },
    { nome: "Rafael", idade: 23 },
    { nome: "Bia",    idade: 17 },
];
    console.log(amigos[0])
    console.log(amigos[1].nome)
    console.log(amigos[2].idade)
    console.log(`Amigos cadastrados: ${amigos.length}`)
}
function exercicio08 () {
    const tarefas = [
  { titulo: "Estudar objetos",             feita: true  },
  { titulo: "Lavar a louça",               feita: false },
  { titulo: "Fazer a lista de JavaScript", feita: false },
  { titulo: "Passear com o cachorro",      feita: true  },
];
  tarefas.forEach((tarefa)=>{ 
    if(tarefa.feita===true) { console.log(`[x] ${tarefa.titulo}`) } 
    else { console.log(`[ ] ${tarefa.titulo}`) }})
}
function exercicio09 () {
    const musicas = [
  { titulo: "Aquarela",          artista: "Toquinho"     },
  { titulo: "Garota de Ipanema", artista: "Tom Jobim"    },
  { titulo: "Asa Branca",        artista: "Luiz Gonzaga" },
];
    const titulos=musicas.map((musica)=>musica.titulo)
    console.log(titulos)

    const faixas=musicas.map((musica)=>`${musica.titulo} - ${musica.artista}`)
    faixas.forEach((faixa)=>console.log(faixa))
}
function exercicio10 () {
    const alunos = [
  { nome: "Ana",    nota: 8   },
  { nome: "Bruno",  nota: 5   },
  { nome: "Carla",  nota: 7   },
  { nome: "Rafael", nota: 6.5 },
  { nome: "Bia",    nota: 9.5 },
];
   const aprovados=alunos.filter((aluno)=>aluno.nota>=7)
   console.log(`Aprovados: ${aprovados.length}`)
   aprovados.forEach((aprovado)=>console.log(`${aprovado.nome}: ${aprovado.nota}`))
}
function exercicio11 () {
    const produtos = [
  { codigo: 101, nome: "Arroz",    preco: 25 },
  { codigo: 102, nome: "Feijão",   preco: 8  },
  { codigo: 103, nome: "Macarrão", preco: 6  },
];
    const achado=produtos.find((produto)=>produto.codigo===102) 
    console.log(`Codigo ${achado.codigo}: ${achado.nome} - R$ ${achado.preco}`)

    const erro=produtos.find((produto)=> produto.codigo===999)
    console.log(erro)
    // O código acima procura, usando o método find(), um objeto dentro do array, produtos[],
    // que tenha o atributo codigo igual a 999, por esse atributo não existir o retorno será undefined(indefinido)
}
function exercicio12 () {
    const alunos = [
  { nome: "Ana",   nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carla", nota: 7 },
];
    /*const nomes = alunos.map((aluno) => { aluno.nome; });
    console.log(nomes);*/
    // O código acima deveria criar um array com os nomes dos alunos mas o resultado é
    // [ undefined, undefined, undefined ];
    // Isso ocorre pelo uso das chaves no retorno do método map(),
    // Versão corrigida de maneira implícita:
    const nomes = alunos.map((aluno) => aluno.nome );
    console.log(nomes);
    // Versão corrigida de maneira explícita:
    const nomes1 = alunos.map((aluno) => {return aluno.nome; });
    console.log(nomes1);
}
function exercicio13 () {
    const compras = [
  { produto: "Pão francês", valor: 1,  quantidade: 10 },
  { produto: "Manteiga",    valor: 12, quantidade: 1  },
  { produto: "Leite",       valor: 5,  quantidade: 2  },
]; 
    let total=0
    compras.forEach((compra)=>{const subtotais=compra.valor*compra.quantidade; console.log(`${compra.quantidade}x ${compra.produto} = R$ ${subtotais}`); total+=subtotais})
    console.log(`Total: ${total}`)
}
function exercicio14 () {
    const lanchonete = [
  { nome: "Suco de laranja", preco: 8, categoria: "bebida"  },
  { nome: "Pastel",          preco: 9, categoria: "salgado" },
  { nome: "Refrigerante",    preco: 6, categoria: "bebida"  },
  { nome: "Coxinha",         preco: 7, categoria: "salgado" },
  { nome: "Água",            preco: 3, categoria: "bebida"  },
];
    const bebidas=lanchonete.filter((item)=>item.categoria==="bebida").map((item)=>item.nome)
    console.log(bebidas)

    const menosDe7=lanchonete.filter((item)=>item.preco<7).map((item)=>item.nome)
    console.log(menosDe7)

    lanchonete.filter((compra)=>compra.categoria==="salgado").map((item)=>`${item.nome} - R$ ${item.preco}`).forEach((item)=>console.log(item))
}
function exercicio15 () {
    const alunos = [
  { nome: "Ana",    nota: 8   },
  { nome: "Bruno",  nota: 5   },
  { nome: "Carla",  nota: 7   },
  { nome: "Rafael", nota: 6.5 },
  { nome: "Bia",    nota: 9.5 },
];
  let mensagem="Aprovados: "
  const aprovados=alunos.filter((aluno)=>aluno.nota>=7).map((aluno)=>aluno.nome)
  aprovados.forEach((aprovado, indice)=> {if(indice===0) {mensagem+=aprovado} else{mensagem+=`, ${aprovado}`}})
  console.log(mensagem)
}
function exercicio16 () {
    const nomes       = ["Arroz", "Leite", "Café"];
    const precos      = [25, 4, 25];
    const quantidades = [2, 3, 1];

    const compras=nomes.map((item, indice)=> {return {produto: `${item}`,quantidade: quantidades[indice],valor: precos[indice]}})
    console.log(compras[1])
    let total=0
    compras.forEach((compra)=>{console.log(`${compra.quantidade}x ${compra.produto} = R$ ${compra.valor*compra.quantidade}`), total+=compra.valor*compra.quantidade})
    console.log(`Total: R$ ${total}`)
}  
function exercicio17 () {
    const cardapio = [
  { nome: "Hambúrguer",   preco: 20 },
  { nome: "Batata frita", preco: 12 },
  { nome: "Refrigerante", preco: 6  },
];

    const pedido = [
  { nome: "Hambúrguer",   quantidade: 2 },
  { nome: "Pizza",        quantidade: 1 },
  { nome: "Refrigerante", quantidade: 2 },
];
    let total=0
    pedido.forEach((linha)=>{
        const produto=cardapio.find((item)=>item.nome === linha.nome);
        if(produto!==undefined){
            const subtotal=linha.quantidade*produto.preco
            console.log(`${linha.quantidade}x ${linha.nome} = R$ ${subtotal}`)
            total+=subtotal
}       else {
            console.log(`${linha.nome} não está no cardapio`)
}
    } ); console.log(`Total: R$ ${total}`)
}
function exercicio18 () {
    const estoque = [
  { nome: "Caderno",  quantidade: 12 },
  { nome: "Lápis",    quantidade: 3  },
  { nome: "Borracha", quantidade: 0  },
  { nome: "Caneta",   quantidade: 4  },
  { nome: "Régua",    quantidade: 0  },
]; 
   const acabando=estoque.filter((item)=>item.quantidade>0).filter((item)=>item.quantidade<5)
   acabando.forEach((item)=>console.log(`Repor: ${item.nome} (só ${item.quantidade})`))
   let esgotado=(estoque.find((item)=>item.quantidade===0))
   console.log(`Primeiro esgotado: ${esgotado.nome}`)
   const esgotados=estoque.filter((item)=>item.quantidade===0).map((item)=>item.nome)
   console.log(esgotados)
   console.log(`Esgotados: ${esgotados.length}`)
}
function exercicio19 () {
    const livros = [
  { titulo: "Vidas Secas",            autor: "Graciliano Ramos",        ano: 1938, disponivel: true  },
  { titulo: "A Hora da Estrela",      autor: "Clarice Lispector",       ano: 1977, disponivel: false },
  { titulo: "O Quinze",               autor: "Rachel de Queiroz",       ano: 1930, disponivel: true  },
  { titulo: "Grande Sertão: Veredas", autor: "Guimarães Rosa",          ano: 1956, disponivel: true  },
  { titulo: "Quarto de Despejo",      autor: "Carolina Maria de Jesus", ano: 1960, disponivel: false },
];
   const disponiveis=livros.filter((item)=>item.disponivel===true).map((item)=>item.titulo)
   console.log(disponiveis)
   const emprestados=livros.filter((item)=>item.disponivel===false)
   console.log(`Emprestados: ${emprestados.length}`)
   function buscarPorAutor(autor) {
        const procurar=livros.filter((item)=>item.autor===autor)
        if (procurar.length===0) {
            console.log(`Nenhum livro de ${autor}`)
        } else {
            if (procurar[0].disponivel===true) {
                console.log(`${procurar[0].titulo} (${procurar[0].ano}): disponivel`)
            } else {
                console.log(`${procurar[0].titulo} (${procurar[0].ano}): emprestado`)
            }
        }
   }
   buscarPorAutor("Clarice Lispector")
   buscarPorAutor("Graciliano Ramos")
   buscarPorAutor("Jorge Amado")
} 
function exercicio20 () {
    const carrinho = [
  { nome: "Tênis", preco: 200, quantidade: 1 },
  { nome: "Meia",  preco: 15,  quantidade: 4 },
  { nome: "Boné",  preco: 45,  quantidade: 2 },
];
    const subtotais=carrinho.map((item)=>{return{nome:item.nome, subtotal: item.preco*item.quantidade}})
    subtotais.forEach((item)=>console.log(`${item.nome}: R$ ${item.subtotal}`))
    let total=0
    subtotais.forEach((item)=>total+=item.subtotal)
    console.log(`Total: R$ ${total}`)
    const caros=subtotais.filter((item)=>item.subtotal>80).map((item)=>item.nome)
    console.log(caros)
    console.log(carrinho[1])
}
function exercicio21 () {
    const cadastros = [
  { nome: "Ana",   email: "ana@email.com",     idade: 20 },
  { nome: "",      email: "semnome@email.com", idade: 30 },
  { nome: "Caio",  email: "",                  idade: 16 },
  { nome: "Paula", email: "paula@email.com",   idade: 17 },
  { nome: "Bruno", email: "bruno@email.com",   idade: 25 },
];
   cadastros.forEach((cadastro,indice)=> {
     if(cadastro.nome.length===0) {
        console.log(`Cadastro ${indice+1}: nome vazio`)
     }
     else if (cadastro.email.length===0) {
        console.log(`Cadastro ${indice+1}: email vazio`)
     }
     else if (cadastro.idade<18) {
        console.log(`Cadastro ${indice+1}: menor de idade`)
     }
     else {
        console.log(`Cadastro ${indice+1}: OK (${cadastro.nome})`)
     }
   })
   console.log(cadastros.filter((cadastro)=>{ return cadastro.nome.length>0 && cadastro.email.length>0 && cadastro.idade>=18}).map((item)=>item.nome))
} 