/*1. Create an array with numeric values
2. Declare a variable to store the sum
3. Use a loop to iterate through the array
4. Add each element to the sum variable
5. Print the final sum
*/

let numbers = [19, 22, 32, 42, 53];
let sum =10;
for (let i = 0; i < numbers.length; i++) {
   let numAr = numbers[i];

    sum = sum + numAr; //10+19 =29+22=51+32=83+42=125+53=178
}

console.log(sum);
