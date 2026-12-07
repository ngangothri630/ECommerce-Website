document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
});

function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");

    // console.log(cart,totalPrice,cartContent);
    let totalBill=0;
    cartContent.innerHTML="";
   

    if (cart.length==0){
        cartContent.innerHTML=`<P>Your cart is empty.Start shopping...</P>`
        totalPrice.innerHTML="";
    }
    else{
        cart.map((Val,index)=>{
            
            console.log(Val);
            totalBill+=Val.price*90;
            let newElement=document.createElement("div");
            newElement.setAttribute("class","prod-info");
            newElement.innerHTML=`
                <div class="d1">
                   
                    <img src="${Val.thumbnail}"/>
                    
                <div id="d2">
                    <h3>${Val.title}</h3><br>
                    <p>Availability Status:${Val.availabilityStatus}</p>
                    <p>Category:${Val.category}</p>
                    <p>Return Policy:${Val.returnPolicy}</p>
                    <p>Shipping Information:${Val.shippingInformation}</p>
                    <p>Stock:${Val.stock}</p>
                    <p>Warranty Information:${Val.warrantyInformation}</p>
                    <p>Price:&#8377;${Val.price}</p> 
                </div> 
                  <button onclick="removeFromCart(${index})">Remove</button>    
            </div>
            
            `;

          cartContent.append(newElement);
          totalPrice.innerHTML=`<h2>your bill is ${totalBill}</h2>`  
        });

    }

}
function removeFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart"))
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart()
}