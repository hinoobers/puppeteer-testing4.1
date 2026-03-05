import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/disappearing_elements");

const elements = await page.$$(".example li");
for(let i = 0; i < elements.length; i++) {
    const text = await elements[i].evaluate(el => el.textContent);
    console.log(`Element ${i + 1}: ${text}`);
}
console.log("On " + elements.length + " elementi");
browser.close();