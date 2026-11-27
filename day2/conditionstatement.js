function launchBrowser(browser){

    if(browser="chrome"){
        console.log("launch chrome browser")
} else 
{
    console.log( "This browser is not chrom browser")
}
}
function runTests(testType){

    switch(testType){
    case "smoke": 
     console.log("the testtype is smoke")
       break
       case "sanity":
     console.log("This testtype is sanity" )
     break
      case "regression,":
     console.log("This testtype is regression," )
     default:
     console.log ("This default testtypeis smoke")
    }
}

 launchBrowser("chrome")
 launchBrowser("firefox")
 runTests("smoke")
  runTests("checkingdefault")


  /*OutPut

  launch chrome browser
launch chrome browser
the testtype is smoke
This default testtypeis smoke

*/