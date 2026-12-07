let productsAvailable=[];
function fetchingData(){
    fetch("https://dummyjson.com/products")
    .then((result)=>{
        return result.json();
    })
.then((val)=>{
   
    console.log(val.products);
    productsAvailable=val.products;
    localStorage.setItem("allproducts",JSON.stringify(productsAvailable));
    displayProduct(productsAvailable);
    
});

}
fetchingData();

function displayProduct(prod){
    console.log(prod);
let output="";
prod.map((val)=>{
        output+=`
            <main>
            <div id="d1">
            <img src="${val.thumbnail}"/>
            
            <h3>${val.title}</h3>
            <div>
            <h5>category:${val.brand}</h5>
            <p>Price:&#8377;${Math.round(val.price*90)}</p>
            </div>
            <div id="k1">
            <button id="btn1">rating:${val.rating}</button>
            
            <button onclick="details(${val.id})" id="btn2">Details</button>
            </div>
            
           </div>
            </main>
             
        `;
    
});
document.getElementById("productContainer").innerHTML=output;   
}
document.getElementById("searchProduct").addEventListener("input",(e)=>{
    let searchTerm=e.target.value.toLowerCase();
    // console.log(searchTerm);

    let filteredProduct=productsAvailable.filter((val)=>{
        return val.title.toLowerCase().includes(searchTerm)||
        val.category.toLowerCase().includes(searchTerm);
    })
    displayProduct(filteredProduct)
})


function details(productid){
    // console.log(productid);
    localStorage.setItem("productid",productid);
    window.location.href="../Details/details.html";
}
