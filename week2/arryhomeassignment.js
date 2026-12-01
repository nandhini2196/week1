/* 1. Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array */
let myArray= ["nandhini",343,"Is",true, undefined]
console.log(myArray);
// push()
let push = myArray.push("jegan","sanjai");
console.log(push); // it willprint the array lenght  push() → Adds elements + Returns length.
console.log(myArray);  // here we will get updated array
console.log(myArray.push("2box",234));
console.log(myArray);
// 'nandhini', 343,'Is',true, undefined,'jegan','sanjai','2box', 234
 
//Use pop() to remove the last element
console.log("here you getting pop() output");
 console.log(myArray.pop());  //234
 
//Use shift() to remove the first element

console.log("shift() to remove the first element ");
 console.log(myArray.shift()); //nandhini

 //Use unshift() to add an element at the beginning
 console.log("unshift() add an element at the beginning");
 console.log(myArray.unshift("kesav"));  // 8
 
 //Use includes() to check whether an element exists
 console.log("includes() to check whether an element exists");
 console.log(myArray);
 /* 'kesav',343,'Is',true,undefined,'jegan','sanjai','2box' */
 console.log(myArray.includes("nandhini")); //false
 console.log(myArray.includes("sanjai")); //true
 //Use indexOf() to find the position of an element
console.log("Use indexOf() to find the position of an element");
/* 'kesav',343,'Is',true,undefined,'jegan','sanjai','2box' */
console.log(myArray.indexOf("sanjai")); // 6

/*Use join() to convert array into string */
console.log("Use join() to convert array into string");
console.log(myArray);
console.log(myArray.join());
/*
[
  'kesav',   343,
  'Is',      true,
  undefined, 'jegan',
  'sanjai',  '2box'
]
kesav,343,Is,true,,jegan,sanjai,2box   Here array is convert as string
*/
console.log("Use reverse() to reverse the array");
console.log(myArray);
console.log(myArray.reverse());
/*
Use reverse() to reverse the array
[
  'kesav',   343,
  'Is',      true,
  undefined, 'jegan',
  'sanjai',  '2box'
]
[
  '2box',  'sanjai',
  'jegan', undefined,
  true,    'Is',
  343,     'kesav'
]
  */

console.log("Use sort() to sort the array");
console.log(myArray);
console.log(myArray.sort());
/*
Use sort() to sort the array
[
  '2box',  'sanjai',
  'jegan', undefined,
  true,    'Is',
  343,     'kesav'
]
[
  '2box',  343,
  'Is',    'jegan',
  'kesav', 'sanjai',
  true,    undefined
]
  */