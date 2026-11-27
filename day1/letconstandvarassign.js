/*
Assignment Details:
Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave differently when printed.
Assignment Requirements:
1. Declare a const name as browserVersion (global)
2. Assign value as Chrome
3. Create a function by name getBrowserVersion
4. Create if condition inside function to check if browser is chrome, then
5. Declare a local variable (browserVersion) and print that variable inside function (outside block)
6. Call that function from the javascript
*/


const browserVersion="Chrome"
function getBrowserVersion(){

    if(browserVersion="Chrome"){

    var browserVersion="firefox"
    console.log (browserVersion, "\nThe var can access outside block")
 
    }

    console.log (browserVersion, "\nvar can access within function")
}

getBrowserVersion()  

/*Output

firefox 
The var can access outside block
firefox 
var can access within function  */

const browserVersion1="Chrome";
function getBrowserVersion1(){

    if(browserVersion1==="Chrome"){
     
    const browserVersion1="edge";
    let browser="firefox";
    console.log(browser, "let and const are block scoping variable")
    console.log (browserVersion1, "Let and const are block scoping");
 
    }

    console.log (browserVersion1, " Here you getting golble initialised variable with Const");
}

getBrowserVersion1() 



/*OutPut

firefox let and const are block scoping variable
edge Let and const are block scoping
Chrome  Here you getting golble initialised variable with Const

*/
