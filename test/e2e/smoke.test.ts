//Un Smoke Test es una prueba básica que comprueba si las funcionalidades esenciales de una aplicación están operativas.
import { describe, it, beforeEach, afterEach } from 'mocha';
import { expect } from 'chai';
import type { WebDriver } from 'selenium-webdriver';

import {
    createDriver,
    BASE_URL
} from '../config/webdriver.config.ts';

describe('Portfolio Web - Smoke Test', function () {

    let driver: WebDriver | undefined;

    beforeEach(async function () {
        driver = await createDriver();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
            driver = undefined;
        }
    });

    it('should load the Astro homepage', async function () {

        if (!driver) {
            throw new Error('WebDriver was not initialized');
        }

        await driver.get(BASE_URL);

        const title = await driver.getTitle();

        expect(title).to.equal('Astro');
    });
});