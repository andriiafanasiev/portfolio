import { defineConfig } from 'vite';
import { render } from './src/layout.js';

// Include navigation, real project links, rates and FAQ in the first response.
export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'prerender-portfolio',
      apply: 'build',
      transformIndexHtml(html) {
        return html.replace('<div id="page"></div>', () => `<div id="page">${render('uk').markup}</div>`);
      },
    },
  ],
});
