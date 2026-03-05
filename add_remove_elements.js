import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");

const addButton = await page.$("button[onclick='addElement()']");
await addButton.click();
await addButton.click();

const deleteButtons = await page.$$("button[onclick='deleteElement()']");
await deleteButtons[0].click();
await deleteButtons[1].click();