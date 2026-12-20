import { site } from './site';

export default function sitemap() {
  // The notice and the two removal guides share one public page.
  return [{ url: site + '/' }];
}
