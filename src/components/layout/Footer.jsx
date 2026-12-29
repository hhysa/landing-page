import { useLanguage } from '../../i18n/useLanguage';
import { site } from '../../site';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-page px-4 py-6 sm:py-8 text-sm text-muted sm:px-6 lg:px-8">
        &copy; {new Date().getFullYear()} <bdi>{site.name}</bdi>.{' '}
        {t.footer.rights}
      </p>
    </footer>
  );
};

export default Footer;
