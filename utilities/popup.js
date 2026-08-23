 export async function switchToPopup(page, action) {
    const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        action()
    ]);

    await popup.waitForLoadState('domcontentloaded');

    return popup;
}

// export async function switchToPopup(page, action) {
//     await action()
//     await page.waitForLoadState('domcontentloaded')
//     return page
// }