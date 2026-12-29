import { useLanguage } from '../i18n/useLanguage';
import Reveal from './Reveal';

const steps = ['talk', 'plan', 'build', 'launch'];

const Process = () => {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="process" className="border-t border-line">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <Reveal as="h2" id="process" className="text-3xl tracking-tight sm:text-5xl">
          {t.process.title}
        </Reveal>
        <Reveal as="p" delay={100} className="mt-4 sm:mt-6 max-w-2xl text-lg text-muted">
          {t.process.text}
        </Reveal>
        <ol className="mt-8 grid gap-6 sm:mt-12 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step}
              delay={index * 80}
              className="border-t-2 border-primary pt-4 sm:pt-6"
            >
              <span
                className="font-heading text-3xl font-medium text-highlighted"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mt-1 text-xl sm:mt-3">{t.process[`${step}Title`]}</h3>
              <p className="mt-2 text-muted">{t.process[`${step}Text`]}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
