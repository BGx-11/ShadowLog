import { site } from './site';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site + '/sitemap.xml' };
}
