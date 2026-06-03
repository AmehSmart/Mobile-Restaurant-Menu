import {menuArray} from "./data.js"

const container = document.getElementById("container")

menuArray.forEach(function(menuItem){
    const menuItemHtml = `
    
<div class="menu-item">
      
  <div class="item-left">
        <span class="emoji">${menuItem.emoji}</span>

        <div>
            <h2>${menuItem.name}</h2>
            <p>${menuItem.ingredients.join(", ")}</p>
            <h3>$${menuItem.price.toFixed(2)}</h3>
        </div>
    </div>
     <button class="add-btn" id="add-btn-${menuItem.id}" data-id="${menuItem.id}">+</button>
 </div
   
    `
    container.innerHTML += menuItemHtml
   
})

const order = []



function renderOrder(){
    let orderHtml = ""
    let totalPrice = 0

    order.forEach(function(item){
        totalPrice += item.price
        orderHtml += `
        <div class="order-item">
        <p>Your Oder</p>
        <span>${item.name}</span>

        <button class="remove-btn"
         id="remove-btn-${item.id}" 
         data-id="${item.id}">Remove</button>

         <span>$${item.price.toFixed(2)}</span>
        
        </div>

   
        `
    })


    if(order.length > 0){
         orderHtml += `
              <hr>
        <div class="total-price">
                 <span>
                 <P>Total Price:</p> 
                 <p>$${totalPrice.toFixed(2)} </p>
                 </span>

        </div>
        
        <div class="complete-btn" id="complete-order-btn">
        <button   >Complete Order</button>
        </div>
    `

    }

   
    document.getElementById("order-container").innerHTML = orderHtml
}
container.addEventListener('click', function(e){
    if(e.target.classList.contains("add-btn")){
        const id = Number(e.target.dataset.id)

        const selectedMenu = menuArray.filter(function(menuItem){
            return menuItem.id === id
        })
        order.push(selectedMenu[0])
        renderOrder()
        console.log(order)  
    }
})
document.addEventListener('click', function(e){
    if(e.target.classList.contains("remove-btn")){
        const id = Number(e.target.dataset.id)
        const index = order.findIndex(function(item){
            return item.id === id
        })

        order.splice(index, 1)
        renderOrder()
      
    }
 
} )


document.addEventListener("click", function(e){

    if(e.target.id === "complete-order-btn"){

        document
            .getElementById("payment-modal")
            .classList.remove("hidden")

    }

})

document
    .getElementById("payment-form")
    .addEventListener("submit", function(e){

        e.preventDefault()

        const name =
            document.getElementById("customer-name").value

        document.getElementById("order-container").innerHTML = `
            <div class="success-message">
                Thanks, ${name}! Your order is on its way!
            </div>
        `

        order.length = 0

        document
            .getElementById("payment-modal")
            .classList.add("hidden")
    })


