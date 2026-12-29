import { useEffect, useRef, useState } from 'react';

// Fades its content in the first time it scrolls into view (see .reveal in index.css).
const Reveal = ({ as: Tag = 'div', delay = 0, className = '', ...props }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible || undefined}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    />
  );
};

export default Reveal;
