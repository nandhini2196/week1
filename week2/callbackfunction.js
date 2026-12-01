
let browser = "Chrome";
function checkBrowserVersion(callback) {
    setTimeout(function() {
        callback(browser);
     }, 2000);
}
function displayBrowserVersion(version) {
    console.log("Browser Version:", version);
}

checkBrowserVersion(displayBrowserVersion);