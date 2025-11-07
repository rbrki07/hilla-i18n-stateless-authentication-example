import { createMenuItems, useViewConfig } from '@vaadin/hilla-file-router/runtime.js';
import { i18n, key, translate } from '@vaadin/hilla-react-i18n';
import { effect, signal } from '@vaadin/hilla-react-signals';
import { AppLayout, Button, DrawerToggle, Icon, SideNav, SideNavItem } from '@vaadin/react-components';
import { useAuth } from 'Frontend/utils/auth';
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';

effect(() => {
  i18n.configure();
});

const documentTitleSignal = signal('');
effect(() => {
  document.title = i18n.translateDynamic(documentTitleSignal.value).value;
});

// Publish for Vaadin to use
(window as any).Vaadin.documentTitleSignal = documentTitleSignal;

export default function MainLayout() {
  const currentTitle = useViewConfig()?.title;
  const navigate = useNavigate();
  const location = useLocation();
  const { state, logout } = useAuth();

  useEffect(() => {
    if (currentTitle) {
      documentTitleSignal.value = currentTitle;
    }
  }, [currentTitle]);

  return (
    <AppLayout primarySection="drawer">
      <div slot="drawer" className="flex flex-col justify-between h-full p-m">
        <header className="flex flex-col gap-m">
          <span className="font-semibold text-l">{translate(key`app.name`)}</span>
          <SideNav onNavigate={({ path }) => navigate(path!)} location={location}>
            {createMenuItems().map(({ to, title, icon }) => (
              <SideNavItem path={to} key={to}>
                {icon ? <Icon src={icon} slot="prefix"></Icon> : <></>}
                {i18n.translateDynamic(title)}
              </SideNavItem>
            ))}
          </SideNav>
        </header>
        <footer className="flex flex-col p-m gap-m" slot="drawer">
          {state.user ? (
            <>
              <div className="flex items-center gap-s">{state.user.username}</div>
              <Button onClick={logout}>Sign out</Button>
            </>
          ) : (
            <a href="/oauth2/authorization/keycloak">Sign in</a>
          )}
        </footer>
      </div>

      <DrawerToggle slot="navbar" aria-label="Menu toggle"></DrawerToggle>
      <h1 slot="navbar" className="text-l m-0">
        {i18n.translateDynamic(documentTitleSignal.value)}
      </h1>

      <Suspense>
        <Outlet />
      </Suspense>
    </AppLayout>
  );
}
