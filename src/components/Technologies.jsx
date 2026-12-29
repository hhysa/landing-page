import {
  siCss,
  siHtml5,
  siIonic,
  siJavascript,
  siNextdotjs,
  siNuxt,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  siVuedotjs,
  siVuetify,
} from 'simple-icons';
import { useLanguage } from '../i18n/useLanguage';
import Reveal from './Reveal';

const groups = [
  {
    id: 'languages',
    items: [
      { name: 'HTML', icon: siHtml5 },
      { name: 'CSS', icon: siCss },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'TypeScript', icon: siTypescript },
    ],
  },
  {
    id: 'web',
    items: [
      { name: 'Vue', icon: siVuedotjs },
      { name: 'Nuxt', icon: siNuxt },
      { name: 'React', icon: siReact },
      { name: 'Next.js', icon: siNextdotjs },
    ],
  },
  {
    id: 'mobile',
    items: [
      { name: 'Ionic Framework', icon: siIonic },
      { name: 'React Native', icon: siReact },
    ],
  },
  {
    id: 'tools',
    items: [
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Vuetify', icon: siVuetify },
      { name: 'Vite', icon: siVite },
    ],
  },
];

const Technologies = () => {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="technologies" className="border-t border-line">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <Reveal as="h2" id="technologies" className="text-3xl tracking-tight sm:text-5xl">
          {t.technologies.title}
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-10 sm:gap-10 lg:grid-cols-4">
          {groups.map((group, index) => (
            <Reveal key={group.id} delay={index * 80}>
              <h3 className="text-lg">{t.technologies[group.id]}</h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {group.items.map(({ name, icon }) => (
                  <li key={name} className="group flex items-center gap-3 text-muted transition-colors hover:text-highlighted">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 shrink-0 fill-primary transition-transform group-hover:scale-125 motion-reduce:transition-none"
                      aria-hidden="true"
                    >
                      <path d={icon.path} />
                    </svg>
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
