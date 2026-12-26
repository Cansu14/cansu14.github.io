// Entry point, the web equivalent of MainActivity.
import { createAppContainer } from './core/container.js';
import { renderApp } from './presentation/views/appView.js';

const container = createAppContainer();
renderApp(document.querySelector('#app'), container);
