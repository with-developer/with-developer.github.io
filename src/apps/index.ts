import type { App } from './types';
import { micmeter } from './micmeter';
import { salaryRun } from './salary-run';

/** Every app with pages on this site, in home page order. */
export const apps: App[] = [micmeter, salaryRun];
