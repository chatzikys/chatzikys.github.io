import { useEffect } from 'react';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { Layout } from '@/components/layout';
import { getPageMeta } from '@/lib/site';

import Home from '@/pages/home';
import About from '@/pages/about';
import Projects from '@/pages/projects';
import Resume from '@/pages/resume';
import NotFound from '@/pages/not-found';

function Router() {
  const [location] = useLocation();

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
