import { ViewConfig } from '@vaadin/hilla-file-router/types.js';
import { key, translate } from '@vaadin/hilla-react-i18n';

export const config: ViewConfig = {
  menu: {
    order: 0,
    icon: 'line-awesome/svg/home-solid.svg',
    title: key`home.menuTitle`,
  },
  title: key`home.viewTitle`,
  loginRequired: true,
};

export default function HomeView() {
  return (
    <div className="flex flex-col h-full items-center justify-center p-l text-center box-border">
      <h2>{translate(key`home.h2`)}</h2>
    </div>
  );
}
