function exercicio01() {
    const numeros = [3, 10, 7, 22, 15, 8];
    const pares=numeros.filter((numero)=> numero%2===0)
    console.log(pares)
    console.log(numeros)
}
function exercicio02() {
    const numeros = [12, 5, 30, 18];
    const primeiroMaiorQue15=numeros.find((numero)=> numero>15)
    const todosMaioresQue15=numeros.filter((numero)=> numero>15)
    console.log(primeiroMaiorQue15)
    console.log(todosMaioresQue15)
}
function exercicio03() {
  const precos = [10, 25, 8, 40, 15];

  /*const caros = precos.filter((preco) => { preco > 20; });
    console.log(caros);*/

  // O código acima deveria retornar [ 25, 40 ] porém o retorno atual é [];
  // isso é causado pelo uso de chaves dentro do método filter();
  // o uso delas impede o retorno implícito, feito pelo JS  numa arrow function, após o =>
  // e como o método usado cria um array novo o retorno é um array vazio, para corrigir há duas possibilidades,

  // Possibilidade 1 (Retorno explícito):
    const caros = precos.filter((preco) => { return preco > 20; });
    console.log(caros);
  // Possibilidade 2 (Retorno implícito, sem chaves):
    const caros2 = precos.filter((preco) => preco > 20);
    console.log(caros2);
}
function exercicio04() {
    const temperaturas = [18, 22, 35, 27, 31];
/*   
     a) temperaturas com filter, temperatura maior que 30;
     b) temperaturas com find, temperatura maior que 30;
     c) temperaturas com filter, temperatura maior que 40;
     d) temperaturas com find, temperatura maior que 40.
*/
   //Os retornos seram respectivamente:
   //[ 35, 31 ]
   //35
   //[]
   //[]
   console.log(temperaturas.filter((temperatura)=>temperatura>30)) 
   console.log(temperaturas.find((temperatura)=>temperatura>30))
   console.log(temperaturas.filter((temperatura)=>temperatura>40))
   console.log(temperaturas.find((temperatura)=>temperatura>40))
   // A diferença da letra c e d é o fato de que o método filter retorna um array e o método find retorna um elemento isolado
}
function exercicio05() {
    const nomes = ["Ana", "Bruno", "Carla", "Bia", "Rafael"];

    const curtos= nomes.filter((nome)=>nome.length<5)
    console.log(curtos)
    console.log(`${curtos.length} nomes curtos`)

    const primeiroComMaisDe5Letras=nomes.find((nome)=>nome.length>5)
    console.log(primeiroComMaisDe5Letras)
 
    console.log(curtos.map((nome)=>nome.toUpperCase()))
}
function exercicio06() {
    const precos = [12, 45, 8, 60, 30, 22];

    const promocao= precos.filter((preco)=>preco<=25)
    console.log(promocao)

    const etiquetas= promocao.map((preco)=>`R$ ${preco}`)
    console.log(etiquetas)

    etiquetas.forEach((etiqueta,indice)=>console.log(`${indice+1}. ${etiqueta}`))
}
function exercicio07() {
    const notas = [7.5, 3, 9, 6, 10, 4.5, 8];
    const aprovados= notas.filter((nota)=>nota>=7)
    console.log(aprovados)

    const recuperacao= notas.filter((nota)=>nota<7)
    console.log(recuperacao)

    console.log(`Aprovados: ${aprovados.length} de ${notas.length}`)

    console.log(notas.find((nota)=>nota===10))
    console.log(notas.find((nota)=>nota<4))

    console.log(notas.find((nota)=>nota===0))
    // O código logo acima busca uma nota 0 dentro do array notas, porém não há uma nota 0,
    // portanto ele retornará undefined pois não existi a nota procurada.
}
function exercicio08() {
    const gastos = [15, 120, 40, 300, 8, 75];

    const grandes= gastos.filter((gasto)=> gasto>50)
    console.log(grandes)

    let total=0
    grandes.forEach((gasto)=>total+=gasto)
    console.log(`${grandes.length} gastos acima de R$ 50, somando R$ ${total}`)
}
function exercicio09() {
    const idades = [12, 17, 18, 25, 15, 30];
    function filtrar(lista, teste) {
        const nova=[]
        for(let i=0; i<lista.length;i++) {
            let item=lista[i]
            if(teste(item)) {
                nova.push(item)
            }
        }
        return nova
    }
    console.log(filtrar(idades, (idade)=>idade>=18))
    console.log(filtrar(idades, (idade)=>idade<18))

    console.log(idades.filter((idade)=>idade>=18))
}
function exercicio10() {
    const precos = [10, 25, 8, 40, 15];
    function achar(lista, teste) {
        const nova=[]
        for (let i=0;i<lista.length;i++) {
            let item=lista[i]
            if(teste(item)) {
                nova.push(item)
            }
        }
        return nova[0]
    }

    console.log(achar(precos, (preco)=>preco>20))
    console.log(achar(precos, (preco)=>preco<10))
    console.log(achar(precos, (preco)=>preco>100))

    console.log(precos.find((preco)=>preco>20))
  // O método find() retorna apenas a primeira aparição de um elemento que satisfaz a condição imposta,
  // por isso ela apenas retorna 25;cdcd
}
exercicio10()