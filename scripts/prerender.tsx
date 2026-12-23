import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import App from '../src/App';

const file = 'dist/index.html';
const template = await readFile(file, 'utf8');
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error('Missing empty root in ' + file);

const content = renderToString(<App />);
await writeFile(file, template.replace(root, () => '<div id="root">' + content + '</div>'));
