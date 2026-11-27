// Going to find number odd or even by using /2

var num=4
if (num/2){
console.log("this number is even number")

} else{
console.log("this is odd number")

}  

/* OutPut
this number is even number
*/

// dynamically passing value to the function
function isOddOrEven(num){
if (num/2){
console.log("this number ",num,"is even number")

} else{
console.log("this is ",num,"odd number")

}
}

isOddOrEven(6)
isOddOrEven(5)
isOddOrEven(7)
isOddOrEven(9)

/*OutPut
this number  6 is even number
this number  5 is even number
this number  7 is even number
this number  9 is even number
*/



// going to find odd or even by using %
function oddeven(x,y){
if(x%y===0){
console.log("the dividen is even number")

}else if (x%y!==0)
{

    console.log("the dividen value is odd number")
}
}
oddeven(8,4)
oddeven(4,4)
oddeven(2,4)
oddeven(20,4)
oddeven(66,4)
console.log("The % used to find dividen value of 8,4,2,20,66 is odd or even")

/*OutPut

the dividen is even number
the dividen is even number
the dividen value is odd number
the dividen is even number
the dividen value is odd number */