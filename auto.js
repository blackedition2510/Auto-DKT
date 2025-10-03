// file: auto.js

const puppeteer = require('puppeteer');

// Hàm chính không đồng bộ
async function runAutomation() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        defaultViewport: null 
    });
    
    const page = await browser.newPage();

    console.log('Đang truy cập Google...');
    await page.goto('https://www.google.com');

    const searchBoxSelector = 'textarea[name="q"]';
    await page.waitForSelector(searchBoxSelector);

    console.log('Đang gõ từ khóa...');
    await page.type(searchBoxSelector, 'hướng dẫn puppeteer');

    // Nhấn Enter
    await page.keyboard.press('Enter');

    // *** Đã thay đổi dòng này ***
    console.log('Đang chờ kết quả...');
    await new Promise(resolve => setTimeout(resolve, 3000)); 

    // 8. Chụp ảnh màn hình kết quả và lưu
    await page.screenshot({ path: 'google-search-result.png' });
    console.log('Đã chụp ảnh màn hình và lưu thành "google-search-result.png"');

    // 9. Đóng trình duyệt
    await browser.close();
    console.log('Tự động hóa hoàn tất.');
}

// Gọi hàm chính
runAutomation().catch(err => {
    console.error('Lỗi tự động hóa:', err);
});