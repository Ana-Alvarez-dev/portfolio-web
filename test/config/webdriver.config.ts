import webdriver from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import type { WebDriver } from 'selenium-webdriver';

const { Builder, Browser } = webdriver;

export const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:4321';

const HEADLESS = process.env.HEADLESS === 'true' || process.env.CI === 'true';

/**
 * Creates and configures a Chrome WebDriver instance.
 * Supports local and CI execution environments.
 */
export async function createDriver(): Promise<WebDriver> {
  const options = new chrome.Options();

  options.addArguments('--window-size=1440,900');

  if (HEADLESS) {
    options.addArguments('--headless');
  }

  return new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();
}
