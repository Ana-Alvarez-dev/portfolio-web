//Centraliza la configuración del navegador para que los casos de prueba no necesiten repetirla.
import webdriver from 'selenium-webdriver';
import type { WebDriver } from 'selenium-webdriver';
//Builder:Construye la instancia del navegador.

const { Builder, Browser } = webdriver;
//Browser.CHROME :Selecciona Google Chrome.

export const BASE_URL =
    process.env.BASE_URL ?? 'http://127.0.0.1:4321';

//WebDriver : Define el tipo de la instancia creada.
//async/await	Permite gestionar operaciones asíncronas.
//createDriver(): Crea una nueva instancia del navegador utilizando el Builder y devuelve un objeto WebDriver que representa la sesión del navegador.
export async function createDriver(): Promise<WebDriver> {
    return new Builder()
        .forBrowser(Browser.CHROME)
        .build();
}