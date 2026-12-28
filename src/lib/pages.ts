import { execFileSync } from 'node:child_process';
import { apps } from '../apps';

/**
 * Every page of this site, by its English path, with the files that hold its content.
 * The sitemap is made from this list, so a new app is in it without further work.
 */
export const pages = [
  { path: '/', files: ['src/home.ts'] },
  ...apps.flatMap(({ slug }) => [
    { path: `/${slug}/`, files: [`src/apps/${slug}`, `:!src/apps/${slug}/privacy.*.md`] },
    { path: `/${slug}/support/`, files: [`src/apps/${slug}/*.ts`] },
    { path: `/${slug}/privacy/`, files: [`src/apps/${slug}/privacy.*.md`] },
  ]),
];

/** The day the content last changed, from the git history, or undefined before the first commit. */
export function lastChanged(files: string[]): string | undefined {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim() || undefined;
  } catch {
    return undefined;
  }
}
