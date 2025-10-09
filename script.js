const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonMapAll = document.querySelector(".map-all");
const buttonSumAll = document.querySelector(".sum-all");
const buttonFilter = document.querySelector(".filter-vegan");

function formatCurrency(value) {
  const newValue = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return newValue;
}

function showAll(productsArray) {
  let myLi = "";
  productsArray.forEach((products) => {
    myLi += `
              <li>
                <img src=${products.src}>
                <p>${products.name}</p>
                <p>${formatCurrency(products.price)}</p>
              </li>
    `;
  });
  list.innerHTML = myLi;
}

function mapAllItems() {
  const newPrice = menuOptions.map((products) => ({
    ...products,
    price: products.price * 0.9,
  }));
  showAll(newPrice);
  console.log(newPrice);
}

function sumAllItems() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  list.innerHTML = `
    <li>
      <p>O valor total eh de ${formatCurrency(totalValue)}</p>
    </li>
  `;
}

function filterVegan() {
  const filterJustVegan = menuOptions.filter((product) => product.vegan);

  showAll(filterJustVegan);
}

buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonMapAll.addEventListener("click", mapAllItems);
buttonSumAll.addEventListener("click", sumAllItems);
buttonFilter.addEventListener("click", filterVegan);
