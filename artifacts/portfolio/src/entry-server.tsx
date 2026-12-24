import { renderToString } from 'react-dom/server';

import App from './App';

export { SITE, getPageMeta, getRoutes } from './lib/site';

export function render(path: string): string {
  return renderToString(<App ssrPath={path} />);
}
