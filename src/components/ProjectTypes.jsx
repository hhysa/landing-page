import {
  BuildingOffice2Icon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  PencilSquareIcon,
  PhotoIcon,
  RocketLaunchIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../i18n/useLanguage';

const projectTypes = [
  { id: 'landing', icon: RocketLaunchIcon },
  { id: 'business', icon: BuildingOffice2Icon },
  { id: 'ecommerce', icon: ShoppingCartIcon },
  { id: 'portfolio', icon: PhotoIcon },
  { id: 'blog', icon: PencilSquareIcon },
  { id: 'webApp', icon: CodeBracketIcon },
  { id: 'mobileApp', icon: DevicePhoneMobileIcon },
];

const ProjectTypes = () => {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="project-types">
      <div className="animate-rise mx-auto [animation-delay:360ms] max-w-page px-4 pb-12 sm:px-6 sm:pb-20 lg:px-8">
        <h2 id="project-types" className="text-lg text-muted">
          {t.types.title}
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:mt-6 sm:gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:flex xl:justify-between">
          {projectTypes.map(({ id, icon: Icon }) => (
            <li
              key={id}
              className="flex items-center gap-2 font-heading font-medium sm:text-lg"
            >
              <Icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
              {t.types[id]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectTypes;
