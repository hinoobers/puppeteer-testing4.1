import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto("https://the-internet.herokuapp.com/context_menu");

const hotSpot = await page.$("#hot-spot");
hotSpot.click({ button: "right" });

// accept dialog
page.on("dialog", async dialog => {
    console.log(dialog.message());
    await dialog.accept();
});
browser.close();