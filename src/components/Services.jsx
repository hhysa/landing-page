import { useLanguage } from '../i18n/useLanguage';
import Reveal from './Reveal';

const services = ['apps', 'landing', 'improve', 'mobile'];

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-16 border-t border-line bg-page-muted">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <Reveal as="h2" className="text-3xl tracking-tight sm:text-5xl">
          {t.services.title}
        </Reveal>
        <ul className="mt-6 grid gap-6 sm:mt-10 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal as="li" key={service} delay={index * 80}>
              <h3 className="text-xl">
                {t.services[`${service}Title`]}
              </h3>
              <p className="mt-2 text-muted">{t.services[`${service}Text`]}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
