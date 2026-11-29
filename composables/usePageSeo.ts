interface PageSeo {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
}

export function usePageSeo({ title, description, canonicalPath, robots }: PageSeo) {
  useSeoMeta({ title, description, robots });

  if (canonicalPath) {
    useHead({
      link: [{ rel: 'canonical', href: new URL(canonicalPath, 'https://tnplr.github.io').href }],
    });
  }
}
