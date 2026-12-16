function exercicio01() {
  const contatos = [
    { nome: "Ana",   telefone: "(11) 91234-5678", cidade: "São Paulo" },
    { nome: "Bruno", telefone: "(21) 99876-5432", cidade: "Rio de Janeiro" },
    { nome: "Carla", telefone: "(31) 98765-4321", cidade: "Belo Horizonte" },
  ];
  function listar(lista) {
    if (lista.length === 0) {
      console.log("Nenhum contato cadastrado")
    } else {
      lista.forEach((item, indice) => console.log(`${indice + 1}. ${item.nome} - ${item.telefone} (${item.cidade})`))
      console.log(`Total: ${lista.length} contatos`)
    }
  }
  listar(contatos);
  listar([]);
}
function exercicio02() {
  const filmes = [];
  function cadastrar(titulo, ano) {
    filmes.push({ titulo: titulo, ano: ano })
    console.log(`Cadastrado: ${titulo} (${ano})`)
  }
  function listar(array) {
    console.log("--- Meus filmes ---")
    array.forEach((item, indice) => console.log(`${indice + 1}. ${item.titulo} - ${item.ano}`))
  }
  cadastrar("Toy Story", 1995);
  cadastrar("Up", 2009);
  cadastrar("Divertida Mente", 2015);
  listar();
}
function exercicio03() {
  const pets = [];

  function cadastrar(nome, especie) {
    //const pets = [] - Linha do erro!
    pets.push({ nome: nome, especie: especie });
    console.log(`${nome} cadastrado!`);
  }

  function listar() {
    pets.forEach((pet) => {
      console.log(`- ${pet.nome} (${pet.especie})`);
    });
    console.log(`${pets.length} pets cadastrados`);
  }

  cadastrar("Rex", "cachorro");
  cadastrar("Mimi", "gato");
  cadastrar("Nemo", "peixe");
  listar();
  // O código acima apresenta um erro ao criar um array com um nome de um array já existente (pets) e tentar adicionar itens ao array e mostra-los
}
function exercicio04() {
  const produtos = [
    { codigo: 1, nome: "Caderno",  preco: 15 },
    { codigo: 2, nome: "Caneta",   preco: 3  },
    { codigo: 3, nome: "Mochila",  preco: 90 },
    { codigo: 4, nome: "Borracha", preco: 2  },
  ];
  function buscar(codigo) {
     return produtos.find((item)=>item.codigo===codigo)
  }
  function mostrar(codigo) {
    let mensage = produtos.filter((item) => codigo === item.codigo).map((item)=>`Codigo ${codigo}: ${item.nome} - R$ ${item.preco}`)
    if (mensage.length===0) {
      console.log(`Código ${codigo}: produto não encontrado`)
    } else {
      console.log(mensage[0])
    }
  }

  mostrar(3);
  mostrar(1);
  mostrar(99);
  console.log(buscar(2));
  console.log(buscar(50));
}
function exercicio05() {
  const contatos = [
    { nome: "Ana",   telefone: "(11) 91234-5678" },
    { nome: "Bruno", telefone: "(21) 99876-5432" },
    { nome: "Carla", telefone: "(31) 98765-4321" },
  ];

  function listar() {
    contatos.forEach((contato) => {
      console.log(`${contato.nome}: ${contato.telefone}`);
    });
  }
  function atualizarTelefone(nome, novoTelefone) {
    procura=contatos.find((item) => item.nome === nome)
    if (procura === undefined) {
      console.log("Nome não está na agenda")
    } else {
      let mudanca = contatos.find((item) => item.nome === nome)
      console.log(`${nome} ${procura.telefone} => ${mudanca.telefone}`)
    }
  }
  listar();
  console.log("---");
  atualizarTelefone("Bruno", "(21) 90000-1111");
  atualizarTelefone("Diego", "(41) 95555-2222");
  console.log("---");
  listar();
}
function exercicio06() {
  let playlist = [
    { titulo: "Aquarela", minutos: 4 },
    { titulo: "Garota de Ipanema", minutos: 5 },
    { titulo: "Trem Bala", minutos: 3 },
    { titulo: "Velha Infância", minutos: 4 },
  ];
  function listar() {
    let subtotal = 0
    playlist.forEach((item, indice) => { console.log(`${indice + 1}. ${item.titulo} (${item.minutos} min)`), subtotal += item.minutos })
    console.log(`${playlist.length} músicas, ${subtotal} minutos`)
  }
  function remover(titulo) {
    if (playlist.find((item)=>item.titulo===titulo)) {
      playlist=playlist.filter((item)=>item.titulo!=titulo)
      console.log("Removida: " + titulo)
    } else {
      console.log(titulo + " não está na playlist")
    }
  }
  listar();
  console.log("---");
  remover("Trem Bala");
  remover("Evidências");
  console.log("---");
  listar();
  }
function exercicio07() {
  let tarefas = [
    { id: 1, titulo: "Estudar filter", feita: true  },
    { id: 2, titulo: "Fazer a lista",  feita: false },
    { id: 3, titulo: "Lavar a louça",  feita: true  },
  ];

  function listar() {
    tarefas.forEach((tarefa) => {
      if (tarefa.feita === true) {
        console.log(`[x] ${tarefa.id}. ${tarefa.titulo}`);
      } else {
        console.log(`[ ] ${tarefa.id}. ${tarefa.titulo}`);
      }
    });
  }

  function remover(id) {
    tarefas=tarefas.filter((tarefa) => tarefa.id !== id);
    console.log(`Tarefa ${id} removida`);
  }

  remover(3);
  listar();
}
function exercicio08() {
  let alunos = [];
  let proximoId = 1;
  function cadastrar(nome, plano) {
    novoAluno = { nome: nome, plano: plano, id: proximoId }
    console.log(`#${proximoId} ${nome} cadastrado no plano ${plano}`)
    alunos.push(novoAluno)
    proximoId++
  }
  function listar() {
    console.log("--- Alunos ---")
    if (alunos.length> 0) {
      alunos.forEach((item) => console.log(`#${item.id} ${item.nome} - ${item.plano}`))
    } else {
      console.log("Nenhum aluno cadastrado")
    }
  }
  function trocarPlano(id, novoPlano) {
    if (alunos.find((item) => item.id === id) !== undefined) {
      console.log(`${alunos[id-1].nome} ${alunos.find((item)=>item.id===id).plano}-> ${novoPlano}`)
      alunos.filter((item) => item.id === id).map((item) => item.plano = novoPlano)
    } else {
      console.log(`Aluno #${id} não encontrado`)
    }
  }
  function remover(id) {
    if (alunos.find((item) => item.id === id) !== undefined) {
      console.log(`# ${id} ${alunos[id-1].nome}  Removido`)
      alunos = alunos.filter((item) => item.id !== id)
    } else {
      console.log(`Aluno #${id} não encontrado`)
    }
  }
  cadastrar("Ana", "mensal");
  cadastrar("Bruno", "anual");
  cadastrar("Carla", "mensal");
  listar();
  trocarPlano(2, "trimestral");
  trocarPlano(9, "anual");
  remover(1);
  remover(7);
  cadastrar("Diego", "mensal");
  listar();
}

function exercicio09() {
  /*let livros = [];
  function buscar(codigo) {
    livros.find((item) => item.codigo === codigo)
  }
  function cadastrar(codigo, titulo, quantidade) {
    const existente = buscar(codigo)
    if (titulo.trim() === "") {
      console.log("Erro: o título não pode ficar vazio")
    } else if (quantidade < 1) {
      console.log(`Erro: ${titulo} precisa de pelo menos 1 exemplar`)
    } else if (existente !== undefined) {
      console.log(`Erro: o código ${codigo} já é do livro "${livros.filter((item)=>item.codigo===codigo).name}"`)
    } else {
      console.log(`Cadastrado: [${codigo}] ${titulo}`)
      livros.push({codigo: codigo, titulo: titulo, quantidade: quantidade})
    }
  }
  function listar() {
    livros.forEach((item)=>console.log(`[${item.codigo}] ${item.titulo} - ${item.quantidade} na estante`))
  }
  function emprestar(codigo) {
    const livro = buscar(codigo);
    if (livro === undefined) {
      console.log(`Livro ${codigo} não existe`);
      return;
    }
    if (livro.quantidade === 0) {
      console.log(`Sem exemplares de "${livro.titulo}"`);
      return;
    }
    livro.quantidade = livro.quantidade - 1;
    console.log(`Emprestado: "${livro.titulo}" (restam ${livro.quantidade})`);
  }

  // DELETE
  function remover(codigo) {
    const livro = buscar(codigo);
    if (livro === undefined) {
      console.log(`Livro ${codigo} não existe`);
      return;
    }
    livros = livros.filter((item) => item.codigo !== codigo);
    console.log(`Removido: "${livro.titulo}"`);
    }*/
    let livros = [];

    function buscar(codigo) {
      return livros.find((livro) => livro.codigo === codigo);
    }
    function cadastrar(codigo, titulo, quantidade) {
      if (titulo.trim() === "") {
        console.log("Erro: o título não pode ficar vazio");
        return;
      }
      if (quantidade < 1) {
        console.log(`Erro: "${titulo}" precisa de pelo menos 1 exemplar`);
        return;
      }
      const existente = buscar(codigo);
      if (existente !== undefined) {
        console.log(`Erro: o código ${codigo} já é do livro "${existente.titulo}"`);
        return;
      }
      livros.push({ codigo: codigo, titulo: titulo.trim(), quantidade: quantidade });
      console.log(`Cadastrado: [${codigo}] ${titulo.trim()}`);
    }
    function listar() {
      console.log("--- Acervo ---");
      livros.forEach((livro) => {
        if (livro.quantidade === 0) {
          console.log(`[${livro.codigo}] ${livro.titulo} - ESGOTADO`);
        } else {
          console.log(`[${livro.codigo}] ${livro.titulo} - ${livro.quantidade} na estante`);
        }
      });
    }
    function emprestar(codigo) {
      const livro = buscar(codigo);
      if (livro === undefined) {
        console.log(`Livro ${codigo} não existe`);
        return;
      }
      if (livro.quantidade === 0) {
        console.log(`Sem exemplares de "${livro.titulo}"`);
        return;
      }
      livro.quantidade = livro.quantidade - 1;
      console.log(`Emprestado: "${livro.titulo}" (restam ${livro.quantidade})`);
    }
    function remover(codigo) {
      const livro = buscar(codigo);
      if (livro === undefined) {
        console.log(`Livro ${codigo} não existe`);
        return;
      }
      livros = livros.filter((item) => item.codigo !== codigo);
      console.log(`Removido: "${livro.titulo}"`);
    }

  cadastrar(101, "Dom Casmurro", 2);
  cadastrar(102, "  O Pequeno Príncipe  ", 1);
  cadastrar(103, "   ", 3);
  cadastrar(104, "Capitães da Areia", 0);
  cadastrar(101, "O Alquimista", 1);
  listar();
  emprestar(102);
  emprestar(102);
  emprestar(555);
  remover(101);
  listar();
}
function exercicio10() {
  let gastos = [];
  let proximoId = 1;
  const categorias = ["mercado", "transporte", "lazer"];
  function adicionar(descricao, valor, categoria) {
    if (descricao.trim() === "") {
      console.log("Erro: descreva o gasto");
      return;
    }
    if (valor <= 0) {
      console.log(`Erro: valor inválido em "${descricao}"`);
      return;
    }
    const categoriaExiste = categorias.find((item) => item === categoria);
    if (categoriaExiste === undefined) {
      console.log(`Erro: a categoria "${categoria}" não existe`);
      return;
    }
    gastos.push({ id: proximoId, descricao: descricao.trim(), valor: valor, categoria: categoria });
    proximoId += 1;
  }
  function listar(lista) {
    let total = 0;
    lista.forEach((gasto) => {
      console.log(`#${gasto.id} ${gasto.descricao} - R$ ${gasto.valor} (${gasto.categoria})`);
      total += gasto.valor;
    });
    console.log(`Total: R$ ${total}`);
  }

  function daCategoria(categoria) {
    return gastos.filter((gasto) => gasto.categoria === categoria);
  }
  function editar(id, novaDescricao, novoValor) {
    const gasto = gastos.find((item) => item.id === id);
    if (gasto === undefined) {
      console.log(`Gasto #${id} não encontrado`);
      return;
    }
    gasto.descricao = novaDescricao;
    gasto.valor = novoValor;
    console.log(`Editado: #${id} ${novaDescricao} - R$ ${novoValor}`);
  }
  function remover(id) {
    const gasto = gastos.find((item) => item.id === id);
    if (gasto === undefined) {
      console.log(`Gasto #${id} não encontrado`);
      return;
    }
    gastos = gastos.filter((item) => item.id !== id);
    console.log(`Removido: #${id} ${gasto.descricao}`);
  }
  function resumo() {
    console.log("=== Resumo do mês ===");
    categorias.forEach((categoria) => {
      let soma = 0;
      daCategoria(categoria).forEach((gasto) => {
        soma += gasto.valor;
      });
      console.log(`${categoria}: R$ ${soma}`);
    });
    let maior = gastos[0];
    gastos.forEach((gasto) => {
      if (gasto.valor > maior.valor) {
        maior = gasto;
      }
    });
    console.log(`Maior gasto: ${maior.descricao} (R$ ${maior.valor})`);
    const descricoes = gastos.map((gasto) => gasto.descricao.toUpperCase());
    console.log(descricoes);
  }

  adicionar("Feira", 120, "mercado");
  adicionar("Ônibus", 50, "transporte");
  adicionar("Cinema", 40, "lazer");
  adicionar("Açougue", 80, "mercado");
  adicionar("   ", 10, "lazer");
  adicionar("Uber", 0, "transporte");
  adicionar("Remédio", 35, "saúde");
  listar(gastos);
  console.log("---");
  editar(2, "Passe do mês", 150);
  editar(9, "Pizza", 60);
  remover(3);
  remover(3);
  console.log("--- Só mercado ---");
  listar(daCategoria("mercado"));
  resumo();
}
