import { useEffect, useRef } from 'react';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { Layout } from '@/components/layout';
import { getPageMeta } from '@/lib/site';

import Home from '@/pages/home';
import About from '@/pages/about';
import Projects from '@/pages/projects';
import Resume from '@/pages/resume';
import NotFound from '@/pages/not-found';

/** Opens each page at its top, except after Back or Forward. */
function useScrollToTop(path: string) {
  const previous = useRef(path);
  const wentBack = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      wentBack.current = true;
    };
    // Capturing, so this runs before the router renders the page.
    window.addEventListener('popstate', onPopState, true);
    return () => window.removeEventListener('popstate', onPopState, true);
  }, []);

  useEffect(() => {
    if (path !== previous.current && !wentBack.current) window.scrollTo(0, 0);
    previous.current = path;
    wentBack.current = false;
  });
}

function Router() {
  const [location] = useLocation();
  useScrollToTop(location);

  useEffect(() => {
    document.title = getPageMeta(location).title;
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/projects" component={Projects} />
      <Route path="/projects/:slug" component={Projects} />
      <Route path="/resume" component={Resume} />
      <Route component={NotFound} />
    </Switch>
  );
}

/** `ssrPath` is only set while the static pages are generated at build time. */
export default function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
      <Layout>
        <Router />
      </Layout>
    </WouterRouter>
  );
}
