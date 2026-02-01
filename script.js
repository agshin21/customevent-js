const targetElement = document.body;
const basketItems = document.getElementById("basket-items");
const orderBtn = document.getElementById("complete-order-btn");

const userDetails = {
    email: "ilkin@example.com",
    address: "Baku, Azerbaijan"
};

function addProduct(name, price) {
    const addToBasketEvent = new CustomEvent("basket:add", {
        detail: {
            ...userDetails,
            productName: name,
            price: price
        }
    })
    targetElement.dispatchEvent(addToBasketEvent)
}

targetElement.addEventListener("basket:add", (e) => {
    console.log("Product adding by:", e.detail.email);

    const li = document.createElement("li")
    li.textContent = `${e.detail.productName} - ${e.detail.price}AZN`
    basketItems.appendChild(li)
})

orderBtn.addEventListener("click", () => {
    const orderCompletedEvent = new CustomEvent("order:completed")

    targetElement.dispatchEvent(orderCompletedEvent)
})

targetElement.addEventListener("order:completed", () => {
    alert("Your order was completed successfully")
    basketItems.innerHTML = "";
})
