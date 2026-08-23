export async function selectByValue(element, value) {
    await element.selectOption(value);
}


export async function selectByLabel(element, text) {
    await element.selectOption({ label: text });
}


export async function selectByIndex(element, index) {
    await element.selectOption({ index: index });
}


 export async function printOptions(dropdown) {
    const options = await dropdown.locator('option').allTextContents();
     for (const option of options) {
        console.log(option.trim());
    }
}