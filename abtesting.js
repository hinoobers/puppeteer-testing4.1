import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/abtest");
// grab h3
const heading = await page.$eval("h3", el => el.textContent);
console.log(heading);
browser.close();