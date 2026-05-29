 
 /*EVENT BUBBLING */
 /*---------------------------------------------- */
 /*
 let  ul = document.querySelector("ul");

 ul.addEventListener("click", function (eve)
 {
  eve.target.style.textDecoration = "line-through";
 });
 */


 /*================================================= */



 /* form and form validation */
/*
let form = document.querySelector("form"); 
 let naam = document.querySelector("#name");
  let  hide = document.querySelector("#hide");
 form.addEventListener("submit", function(dets){
    dets.preventDefault(); 
    //console.log(naam.value);
 let lan = naam.value.length;
  if(lan<2){
    hide.style.display="initial";
    
  }else{
    hide.style.display ="none";
  }
});
*/
/*------------------------------------------------------------------- */
/*------------------------------------------------------------------- */
/*---------------------------------TIME AND INTERVAL---------------------------------- */

/*
setTimeout(function(){
  console.log("hellow wellow");
},1000);

setInterval(function(){
  console.log("youhyouhuyouhu");
},4000)

*/

/* time interval se backcounting bnayge */
/*

let count =10;
 let interval = setInterval(function(){
  if (count>=1){
    count--;
    console.log(count);

  }
  else{
    clearInterval(interval);
    console.log("end");
  }


},2000);
*/

/************************************************** */

let alert = document.querySelector("#alert");

setTimeout(function(){
  alert.style.visibility = "hidden";

},3000);
