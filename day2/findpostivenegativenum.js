console.log("Doing with If else")

var num=6
if (num >0){
console.log("this",num," is postive number")
}
else if (num <0){

console.log("this",num, "is negative number")
}else {
    console.log("this",num,"number is neutral.")
} 

/* OutPut
Doing with If else
this 6  is postive number
*/

console.log("Doing with function and if else condition inside the function")


function isPositiveOrNegative(num){
if (num >0){
console.log("this",num," is postive number")
}
else if (num <0){

console.log("this",num, "is negative number")
}else {
    console.log("this",num,"number is neutral.")
}
}
isPositiveOrNegative(5)
isPositiveOrNegative(6)
isPositiveOrNegative(-8)
isPositiveOrNegative(0)

/*Doing with function and if else condition inside the function
this 5  is postive number
this 6  is postive number
this -8 is negative number
this 0 number is neutral.

*/