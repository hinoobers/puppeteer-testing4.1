import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/broken_images");

const imgs = await page.$$("img");

let imgCount = 0;
let brokenCount = 0;

for (let i = 0; i < imgs.length; i++) {
    const src = await imgs[i].getProperty("src");
    const srcValue = await src.jsonValue();
    if(srcValue.includes("forkme")) {
        // Pole lehega seotud
        continue;
    }
    // check if image is broken
    const isBroken = await page.evaluate(img => {
        return !img.complete || img.naturalWidth === 0;
    }, imgs[i]);

    imgCount += 1;
    if(isBroken) {
        brokenCount += 1;
    }
}

console.log(`Leitud ${imgCount} pilti, millest ${brokenCount} on katki.`);
browser.close();