
function look(array) {
  let mensage=""
  for (let i = 0; i < array.length; i++) {
    mensage+= `${array[i].name}: ${array[i].price} x  R$ ${array[i].quantity}\n`
  }
    return mensage
}


function finalMensage(buyerN, buyerC, sellerN, sellerC, services) {
  let hr = document.createElement("hr")
  form.append(hr)

  let total = 0
  services.forEach((item) => total += Number(item.price) * Number(item.quantity))

  let final = document.createElement("p")
  final.style.whiteSpace="pre-line"
  final.textContent = `Buyer Name: ${buyerN.value} || Buyer CNPJ: ${buyerC.value}\n
                       Seller Name: ${sellerN.value} || Seller CNPJ: ${sellerC.value}\n
                       ${look(services)}
                       R$ ${total.toFixed(2)}`
  form.append(final)
}


function verificFirstInputs(buyerN, buyerC, sellerN, sellerC, amount) {
  if (buyerN.trim() === "" || buyerC.trim() === "" || sellerN.trim() === "" || sellerC.trim() === "" || amount.trim() === "" || Number.isNaN(Number(amount))|| Number(amount)<=0 || buyerC.trim().length !==12 || sellerC.trim().length !== 12) {
    console.log("erro")
  } else {
    services(amount, list, list2, buyerName, buyerCNPJ, sellerName, sellerCNPJ)
  }
}


function verificSecondInputs(service, buyerName, buyerCNPJ, sellerName, sellerCNPJ) {
  let condition = service.filter((item) => item.name.trim() === "" || item.quantity.trim() === "" || item.price.trim() === "" || !Number.isFinite(Number(item.quantity)) || !Number.isFinite(Number(item.price)) || Number(item.quantity) <= 0 || Number(item.price) <= 0)
  if (condition.length === 0) {
    chose(service, buyerName, buyerCNPJ, sellerName, sellerCNPJ)
  } else {
    console.log("erro")
  }
}


function chose(array, buyerName, buyerCNPJ, sellerName, sellerCNPJ) {
  let hr = document.createElement("hr")
  form.append(hr)

  let question4 = document.createElement("h3")
  question4.textContent = "Do you want to see how your grade turned out?"
  form.append(question4)

  let option = document.createElement("input")
  option.id="y/n"
  form.append(option)

  let br = document.createElement("br")
  form.append(hr)

  let send = document.createElement("button")
  send.type = "button"
  send.textContent="Confirm"
  form.append(send)

  send.addEventListener("click", (event) => {
    event.preventDefault()
    let result = document.getElementById("y/n").value.toUpperCase()
    if (!["Y", "YES", "N", "NO"].includes(result.trim())) {
      console.log("erro")
    } else if(result==="YES" || result==="Y") {
      finalMensage(buyerName, buyerCNPJ, sellerName, sellerCNPJ, array)
    } else if(result==="NO" || result==="N") {
      let mensage = document.createElement("h3")
      mensage.textContent = "Your invoice has been successfully issued!"
      form.append(mensage)
    }
  })
}


function services(numberOfLoops, array , service, buyerName, buyerCNPJ, sellerName, sellerCNPJ) {
  for (let i = 0; i < numberOfLoops; i++) {
    let question1 = document.createElement("h3")
    question1.textContent = "Type the Service Name: "
    form.append(question1)
    let serviceName = document.createElement("input")
    form.append(serviceName)

    let question2 = document.createElement("h3")
    question2.textContent = "Enter how many Services of this type were used: "
    form.append(question2)
    let serviceQuantity = document.createElement("input")
    form.append(serviceQuantity)

    let question3 = document.createElement("h3")
    question3.textContent = "Type the Service Price: "
    form.append(question3)
    let servicePrice = document.createElement("input")
    form.append(servicePrice)

    let hr=document.createElement("hr")
    form.append(hr)

    array.push({ name: serviceName, quantity: serviceQuantity, price: servicePrice})

  }
  let invite = document.createElement("button")
  invite.type = "button"
  invite.textContent = "Send Informations"
  form.append(invite)

  invite.addEventListener("click", (event) => {
    event.preventDefault()
    array.forEach((item) => service.push({ name: item.name.value, quantity: item.quantity.value, price: item.price.value }))
    verificSecondInputs(service, buyerName, buyerCNPJ, sellerName, sellerCNPJ)
  })
}
let list = []

let list2= []

let form = document.getElementById("form")

let button = document.getElementById("button")

button.addEventListener("click", (event) => {
  event.preventDefault()

  let buyerName = document.getElementById("buyerName").value
  let buyerCNPJ = document.getElementById("buyerCNPJ").value

  let sellerName = document.getElementById("sellerName").value
  let sellerCNPJ = document.getElementById("sellerCNPJ").value

  let amount = document.getElementById("amount").value
  verificFirstInputs(buyerName, buyerCNPJ, sellerName, sellerCNPJ, amount)

  form.append(hr)
})
