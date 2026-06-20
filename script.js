// const date = new Date();
// const year = date.getFullYear()
// const button = document.getElementById("button")

// button.addEventListener("click", function ageCalc(){
//    const inputValue = document.getElementById("inputvalue")
//    const num2 = inputValue.value;
//    let newAge = year - num2;
//    document.getElementById("outputid").innerText=` your age  ${newAge}`;
// });
//cccc

function ageCalc(){
   const date = new Date();
   const year =date.getFullYear();
   const inputValue = document.getElementById("inputvalue");
   const num2= inputValue.value;
   const newAge = year - num2;
   if (String(newAge).length < 4){
   document.getElementById("outputid").innerText="Yo! you are " + newAge + " years old.";}
   else if (String(newAge).length > 3){
      document.getElementById("outputid").innerText="Yo! you were born in " + newAge;
   }
} ;


