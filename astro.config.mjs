import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

if (!process.env.PUBLIC_LEAD_ENDPOINT) {
  console.warn('\n[budaro] UWAGA: brak PUBLIC_LEAD_ENDPOINT — formularze działają w trybie demo i NIE wysyłają leadów do CRM.\n');
}

// Funnel Lab: lejki testowe i ich wewnętrzny indeks nie idą do mapy strony
const FUNNEL_LAB = ['funnel-lab', 'dobierz-dom', 'koszt-domu', 'zobacz-dom', 'sprawdz-dzialke', 'harmonogram-budowy', 'porownaj-oferty', 'dom-bez-zarzadzania-budowa', 'dom-na-twoj-budzet', 'porownaj-technologie', 'koszty-ogrzewania'];

export default defineConfig({
  site: 'https://budaro.pl',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // strony reklamowe i wydruki PDF nie idą do indeksu
      filter: (page) => !FUNNEL_LAB.some((s) => page.includes(`/${s}/`)) && !page.includes('/lp/') && !page.includes('/druk/') && !page.includes('/wycena/') && !page.includes('/podglad/') && !page.includes('/gpt/') && !page.includes('/konfigurator/'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
