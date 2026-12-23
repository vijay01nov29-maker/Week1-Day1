// Used Let inside the block; 
// so the output will be Chrome 1.1 and Chrome

const browserVersion = 'Chrome';

function getBrowserVersion() {
    if(browserVersion === 'Chrome') {
        let browserVersion = 'Chrome 1.1';
        console.log('The browser version is ' + browserVersion);
    }
    console.log('The browser version is ' + browserVersion);
}

getBrowserVersion() 

