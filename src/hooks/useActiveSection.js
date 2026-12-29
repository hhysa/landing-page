import { useEffect, useState } from 'react';

// Returns the id of the section currently in view.
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const atBottom =
        window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2;
      const line = clientHeight * 0.4;
      const passed = ids.filter((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      // The last section may be too short to ever reach the line.
      setActiveId(atBottom ? ids.at(-1) : (passed.at(-1) ?? ids[0]));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return activeId;
}
