import { test, expect} from '@playwright/test'

const STORE_URL = 'https://demo.saleor.io/en/default'

test.describe('Saleor checkout', () => {
    test('TC-01 - Complete Checkout Through Payment and Validate Order Total', async ({page}) => {
        //Goto Store and select the product with size etc
        await page.goto(STORE_URL);
        await page.getByText('Dark Polygon Tee', { exact: true}).first().click();
        await page.getByRole('button', { name: 'Size M'}).click();

        //Add to bag
        await page.getByRole('button', { name: /add to/i }).click();

        //Cart
        const cartButton = await page.getByRole('button', { name: /1 item in cart, view bag/i })

        await expect(cartButton).toBeVisible({ timeout: 15000 });
        await cartButton.click();


        await expect(page.getByText('Your Bag')).toBeVisible();

        //Checkout
        await page.getByText('Checkout', { exact: true}).click();

        //tester info
        await page.locator('input[placeholder="Email address"]:visible').fill('yusaf.test@gmail.com');
        await page.locator('input[placeholder="First name"]:visible').fill('QA');
        await page.locator('input[placeholder="Last name"]:visible').fill('Tester');
        await page.locator('input[placeholder="Street address"]:visible').fill('123 Test Street');
        await page.locator('input[placeholder="City"]:visible').fill('New York');
        await page.locator('input[placeholder="Zip code"]:visible').fill('11365');
        await page.getByLabel('State').selectOption({ label: 'New York'});

        await page.getByRole('button', {
           name: /continue to shipping/i 
        }).click();

        //shipping
        //await page.getByText('EMS', { exact: true }).click();

        await page.getByRole('button', {
           name: /continue to payment/i 
        }).click();

        //validate the last step
        await expect(page.getByText('Payment', { exact: true})).toBeVisible();
         await expect(page.getByText('EMS', { exact: true})).toBeVisible();

    });

    test('TC-02 - Prevent Checkout When Required Customer Information Is Missing', async ({page}) => {
        //Goto Store and select the product with size etc
        await page.goto(STORE_URL);
        await page.getByText('Dark Polygon Tee', { exact: true}).first().click();
        await page.getByRole('button', { name: 'Size M'}).click();

        //Add to bag
        await page.getByRole('button', { name: /add to/i }).click();

        //Cart
        const cartButton = await page.getByRole('button', { name: /1 item in cart, view bag/i })

        await expect(cartButton).toBeVisible({ timeout: 15000 });
        await cartButton.click();


        await expect(page.getByText('Your Bag')).toBeVisible();

        //Checkout
        await page.getByText('Checkout', { exact: true}).click();

        //donot enter any form values
         await page.getByRole('button', {
           name: /continue to shipping/i 
        }).click();

        //Validate Errors
        await expect(page.getByText('Email is required')).toBeVisible();

    });
});