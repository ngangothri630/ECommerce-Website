document.getElementById("d2").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let mobile=document.getElementById("mobile").value;
//    console.log(name,email,password,mobile);

   let userData={
    username:name,
    useremail:email,
    userpassword:password,
    usermobile:mobile
   };
localStorage.setItem("userInfo",JSON.stringify(userData));
   window.location.href="./Login.html"

})