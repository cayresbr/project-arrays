// const list = document.querySelector('ul')
// const buttonShowAll = document.querySelector('.show-all')


// function showAll() {
// let myLi = ''
// menuOptions.forEach((abacaxi) => {
//     myLi += `
//               <li>
//                 <img src=${abacaxi.src}>
//                 <p>${abacaxi.name}</p>
//                 <p>${abacaxi.price}</p>
//               </li>
//     `
//   })

//   list.innerHTML = myLi
// }



// buttonShowAll.addEventListener('click', showAll)

const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')


function showAll(productsArray) {
  let myLi = ''
  productsArray.forEach((products) => {
    myLi += `
              <li>
                <img src=${products.src}>
                <p>${products.name}</p>
                <p>${products.price}</p>
              </li>
    `
  })
  list.innerHTML = myLi
}

function mapAllItems() {
  const newPrice = menuOptions.map((products) => ({
    ...products,
    price: products.price * 0.9,
  }))
  showAll(newPrice)
  console.log(newPrice)
}


buttonShowAll.addEventListener('click',() => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAllItems)