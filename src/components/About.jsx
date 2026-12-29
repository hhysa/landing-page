import { useLanguage } from '../i18n/useLanguage';
import Reveal from './Reveal';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about-me" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <Reveal as="h2" className="text-3xl tracking-tight sm:text-5xl">
          {t.about.title}
        </Reveal>
        <Reveal as="p" delay={100} className="mt-4 sm:mt-6 max-w-2xl text-lg text-muted">
          {t.about.text}
        </Reveal>
      </div>
    </section>
  );
};

export default About;
