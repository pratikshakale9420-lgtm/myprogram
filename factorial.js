const number =5;
let factorial = 1;

if(number <=0){
    console.log("factorial is not defined for negative number");
 }else{
   for(let current =1; current<=number; current++){
     factorial = factorial* current;
}
console.log(number +"! =",factorial);
 }