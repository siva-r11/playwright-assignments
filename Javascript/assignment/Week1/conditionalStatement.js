function launchBrower(browser) {
    if (browser = 'Chrome') {
        console.log("Launch chrome browser:", browser);
    } else {
        console.log("No chrome browser");
    }
}
launchBrower('Chrome')

function runTest(testType) {
    switch (testType) {
        case "Regression":
            console.log("We have to Perform Regression Test");
            break;

        case "Sanity":
            console.log("We have to perform Sanity Test")
            break;

        default:
            console.log("we have to perform Smoke test")
            break;
    }
} runTest('Regression')