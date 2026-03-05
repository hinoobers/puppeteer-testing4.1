import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/checkboxes");

const checkboxes = await page.$$("input[type='checkbox']");

for(let i = 0; i < checkboxes.length; i++) {
    const isChecked = checkboxes[i].evaluate(checkbox => checkbox.checked);
    if(!isChecked) {
        checkboxes[i].click();
    }

}

for(let i = 0; i < checkboxes.length; i++) {
    const isChecked = checkboxes[i].evaluate(checkbox => checkbox.checked);
    console.log(`Checkbox ${i + 1} on ${isChecked ? "märgitud" : "mitte märgitud"}`);
}
browser.close();