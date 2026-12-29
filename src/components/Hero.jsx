import { useLanguage } from '../i18n/useLanguage';
import HeroImage from './HeroImage';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative isolate scroll-mt-16">
      <div
        className="animate-glow hero-glow pointer-events-none absolute inset-x-0 -top-px -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-page items-center gap-10 px-4 pt-14 pb-10 sm:gap-14 sm:px-6 sm:pt-32 sm:pb-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h1 className="animate-rise max-w-3xl text-5xl tracking-tight sm:text-7xl lg:text-5xl xl:text-6xl">
            {t.hero.title}
          </h1>
          <p className="animate-rise [animation-delay:120ms] mt-4 sm:mt-6 max-w-2xl text-lg text-muted sm:text-xl/8">
            {t.hero.text}
          </p>
          <div className="animate-rise mt-6 flex sm:mt-10 [animation-delay:240ms] flex-wrap gap-4">
            <a
              href="#work-with-me"
              className="rounded-md transition hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none bg-primary px-4 py-2.5 font-medium text-neutral-900 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlighted"
            >
              {t.hero.contact}
            </a>
            <a
              href="#services"
              className="rounded-md transition hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none px-4 py-2.5 font-medium text-highlighted ring-1 ring-line ring-inset hover:bg-page-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlighted"
            >
              {t.hero.services}
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <HeroImage />
        </div>
      </div>
    </section>
  );
};

export default Hero;
