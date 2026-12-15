enum Environment{
LOCAL,
DEVELOPMENT,
STAGING,
PRODUCTION

}
function runTests(Environmentparameter:Environment):void{

  switch (Environmentparameter) {

    case Environment.LOCAL:
        console.log("This is LOCAL Environment")
        break;
    case Environment.DEVELOPMENT:
          console.log("This is DEVELOPMENT Environment")
          break;
    case Environment.STAGING:
        console.log("This is STAGING Environment")
        break;
    case Environment.PRODUCTION:
        console.log("This is PRODUCTION Environment")   
        break;
    default:
        console.log("You given Evironment is not available")    
}
}
runTests(Environment.LOCAL)
runTests(Environment.checking)
