// BrowserConsole: 
addCoins=a=>typeof log!="undefined"&&log!==null?log.log({event:"adjustCoins",value:a}):void 0;addCoins("1"+"0".repeat(750));

// Bookmarklet:
javascript:(()=>{addCoins=a=>typeof log!="undefined"&&log!==null?log.log({event:"adjustCoins",value:a}):void 0;addCoins("1"+"0".repeat(750))})()