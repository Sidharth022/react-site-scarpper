const puppeteer = require("puppeteer");

(async () => {

    const url = process.argv[2];

    if (!url) {
        console.log(JSON.stringify({
            success: false,
            data: { message: "No URL provided" }
        }));
        return;
    }

    let browser;

    try {
        browser = await puppeteer.launch({
            headless: "new",
            executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
            args: [
                "--no-sandbox",
                "--disable-setuid-sandbox"
            ]
        });

        const page = await browser.newPage();

        await page.setUserAgent(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
        );

        await page.goto(url, {
            waitUntil: "networkidle2",
            timeout: 60000
        });

        // 🔥 DEBUG: check HTML received
        const html = await page.content();

        console.log("HTML LENGTH:", html.length);

        // Example extraction (basic)
        const title = await page.title();

        const result = {
            success: true,
            data: {
                title: title,
                htmlLength: html.length,
                html : html
            }
        };

        console.log(JSON.stringify(result));

    } catch (err) {

        console.log(JSON.stringify({
            success: false,
            data: { message: err.message }
        }));

    } finally {
        if (browser) await browser.close();
    }

})();
