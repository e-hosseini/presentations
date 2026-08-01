import { useEffect } from 'react';

const SITE = 'Ehsan Hosseini';

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `Presentations · ${SITE}`;
  }, [title]);
}
