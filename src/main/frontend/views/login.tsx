import { ViewConfig } from '@vaadin/hilla-file-router/types.js';
import { key, translate } from '@vaadin/hilla-react-i18n';
import { useSignal } from '@vaadin/hilla-react-signals';
import { LoginI18n, LoginOverlay } from '@vaadin/react-components';
import { useAuth } from 'Frontend/utils/auth';

export const config: ViewConfig = {
  title: key`login.viewTitle`,
  menu: { exclude: true },
};

export default function LoginView() {
  const { login } = useAuth();
  const hasError = useSignal(false);

  const loginTranslations: LoginI18n = {
    header: {
      title: translate(key`app.name`),
    },
  };

  return (
    <LoginOverlay
      opened
      error={hasError.value}
      noForgotPassword
      i18n={loginTranslations}
      onErrorChanged={(event) => {
        hasError.value = event.detail.value;
      }}
      onLogin={async ({ detail: { username, password } }) => {
        const { error } = await login(username, password);
        hasError.value = Boolean(error);
      }}
    />
  );
}
