export const site = 'https://shadowlog.iambgx.in';
export const title = 'ShadowLog is discontinued | Windows and Android removal guide';
export const description = 'Development and support for ShadowLog have ended. Find removal steps for Windows and Android, device safety advice and links to official help.';

export function pageMetadata(path, pageTitle, summary) {
  const image = { url: '/shadowlog-discontinued.jpg', width: 1200, height: 630, alt: 'ShadowLog is discontinued. Removal help for Windows and Android.' };
  const url = site + path;
  return {
    title: pageTitle, description: summary,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'ShadowLog', url, title: pageTitle, description: summary, images: [image] },
    twitter: { card: 'summary_large_image', title: pageTitle, description: summary, images: [image] },
  };
}
