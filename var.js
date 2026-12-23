/*Used Var outside the block; No error
Hoisting is done here because we are 
using var after if statement, so it skips the if condition
So the output will be undefined*/


const browserVersion = 'Chrome';

function getBrowserVersion(){
    if(browserVersion === 'Chrome'){
        var browserVersion = 'Chrome 1.1';
        console.log('The browser version is Chrome ' + browserVersion); 
    }
    console.log('The browser version is ' + browserVersion);       
}

getBrowserVersion()
