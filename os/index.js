const os = require("node:os");
const path = require("node:path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
})

function printOsInfo() {
    console.log("Platform:", os.platform());
    console.log("Free Memory: ", (os.freemem() / 1024 ** 3).toFixed(2));
    console.log("Home directory: ", os.homedir());
    console.log("Computer name: ", os.hostname());
    console.log("Network interfaces: ", os.networkInterfaces());
}

function checkFreeMemory() {
    const hasEnoughMemory = os.freemem() > 4 * 1024 ** 3;
    console.log("Has enough memory (> 4 GB):", hasEnoughMemory);
    return hasEnoughMemory;
}

function printOsInfoIfAllowed() {
    if(process.env.MODE !== 'admin') {
        console.log("Access denied. You do not have permission to view OS information.");
        return;
    }
    printOsInfo();
}

checkFreeMemory();
printOsInfoIfAllowed();