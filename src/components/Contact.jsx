import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { siWhatsapp } from 'simple-icons';
import { useLanguage } from '../i18n/useLanguage';
import { site } from '../site';
import Reveal from './Reveal';

const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const BrandIcon = ({ path, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d={path} />
  </svg>
);
const WhatsAppIcon = (props) => <BrandIcon path={siWhatsapp.path} {...props} />;
const LinkedInIcon = (props) => <BrandIcon path={LINKEDIN_PATH} {...props} />;

const { email, phone, whatsapp, linkedin } = site.contact;
const digits = (number) => number.replace(/\D/g, '');

// Anything left empty in site.js is not shown.
const channels = [
  { id: 'email', value: email, href: `mailto:${email}`, icon: EnvelopeIcon },
  {
    id: 'whatsapp',
    value: whatsapp,
    href: `https://wa.me/${digits(whatsapp)}`,
    icon: WhatsAppIcon,
    external: true,
  },
  { id: 'phone', value: phone, href: `tel:+${digits(phone)}`, icon: PhoneIcon },
  {
    id: 'linkedin',
    value: linkedin,
    href: `https://www.${linkedin}`,
    icon: LinkedInIcon,
    external: true,
  },
].filter((channel) => channel.value);

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="work-with-me" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <Reveal as="h2" className="text-3xl tracking-tight sm:text-5xl">
          {t.contact.title}
        </Reveal>
        <Reveal as="p" delay={100} className="mt-4 max-w-2xl text-lg text-muted sm:mt-6">
          {t.contact.text}
        </Reveal>
        <ul className="mt-6 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {channels.map(({ id, value, href, icon: Icon, external }, index) => (
            <Reveal as="li" key={id} delay={index * 80}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex h-full items-center gap-4 rounded-md border border-line p-4 transition-colors hover:border-primary hover:bg-page-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlighted"
              >
                <Icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-medium text-highlighted">
                    {t.contact[id]}
                  </span>
                  <bdi dir="ltr" className="block text-sm break-words text-muted">
                    {value}
                  </bdi>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
