const browserVersion = 'Chrome'

function getBrowserVersion(){
    if (browserVersion === 'Chrome') {
       var browserVersion ='LocalChrome';
    //    let browserVersion ='Chrome'; 
    // console.log("Print inside the block", browserVersion);
    }
    console.log("Print inside the function", browserVersion);
    
}
getBrowserVersion();

const browserVersion1 = 'Chrome'

function getBrowserVersion1(){
    if (browserVersion1 === 'Chrome') {
       let browserVersion1 ='LocalChrome'; 
    console.log("Print inside the block", browserVersion1);
    }
    console.log("Print inside the function", browserVersion1);
    
}
getBrowserVersion1();