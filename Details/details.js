document.addEventListener("DOMContentLoaded",()=>{
    let productsAvailable=JSON.parse(localStorage.getItem("allproducts"));
    let productid=localStorage.getItem("productid");
    let productDetails=document.getElementById("productDetails");
    console.log(productDetails,productsAvailable,productid);

    if(productsAvailable && productid){
        let selectedProduct=productsAvailable.find((v)=>{
            return v.id==productid;
        })
        if(selectedProduct){
                productDetails.innerHTML=`
                <main>
                <img src="${selectedProduct.thumbnail}"/>
                <h1>${selectedProduct.title}</h1>
                <h3>Brand:${selectedProduct.brand}</h3>
                <p>category:${selectedProduct.category}</p>
                <p>Description:${selectedProduct.description}</p>
                 <p>Description:${selectedProduct.reviews}</p>
                <button id="addToCart">AddtoCart</button>
                <button id="BackToHome">BackToHome</button>
               

                </main>`;
            document.getElementById("BackToHome").addEventListener("click",()=>{
                window.location.href="../Home/index.html";
            });
            document.getElementById("addToCart").addEventListener("click",()=>{
                cartproducts(selectedProduct)
            });
        }

    
    }else{
        productDetails.innerHTML=`<p>product not found</p>`
    }
    
});
function cartproducts(product){
    let cart=JSON.parse(localStorage.getItem("cart"))||[]
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product added successfully")
}