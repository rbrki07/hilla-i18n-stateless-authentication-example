import { ViewConfig } from '@vaadin/hilla-file-router/types.js';
import { key, translate } from '@vaadin/hilla-react-i18n';

export const config: ViewConfig = {
  menu: {
    order: 1,
    icon: 'line-awesome/svg/question-circle.svg',
    title: key`about.menuTitle`,
  },
  title: key`about.viewTitle`,
  loginRequired: true,
};

export default function AboutView() {
  return (
    <div className="flex flex-col h-full items-center justify-center p-l text-center box-border">
      <h2>{translate(key`about.h2`)}</h2>
    </div>
  );
}
