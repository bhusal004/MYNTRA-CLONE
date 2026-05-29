 let frm = document.querySelector(".form");

 frm.addEventListener("submit", function(e)
 {
    e.preventDefault();

    let email = document.querySelector("#email");
    let password = document.querySelector("#password");
    let error_style = document.querySelectorAll(".error-message");

   
     let restrict = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   
     let passwordels= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let result1 = restrict.test(email.value);
 
    let result2 = passwordels.test(password.value);
    console.log(result1,result2);

 if(!result1){
  error_style[0].style.visibility ="visible";
  
 }
 
if(!result2){
  error_style[1].style.visibility ="visible"; 
 }
 let submit = document.querySelector(".submiteed");
 if(submit){
  submit.style.visibility = "visible";
 }

 frm.reset(); //isse form ki previous data htt jayga input text blank ho jyga 
 error_style[0].style.visibility ="hidden";
 error_style[1].style.visibility ="hidden";
 submit.style.visibility = "hidden";
 });