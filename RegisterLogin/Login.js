document.getElementById("d2").addEventListener("submit",(e)=>{
    e.preventDefault();
   
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
   
//    console.log(name,email,password,mobile);

let userData=JSON.parse(localStorage.getItem("userInfo"));

if(userData && userData.useremail == email &&
   userData.userpassword == password){
    window.location.href="../index.html";
}else{
    alert("Invalid Credentials")
    window.location.reload();
}



})