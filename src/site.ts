import { getCollection } from 'astro:content';

export const channels: { label: string; url: string }[] = [
  { label: 'GitHub', url: 'https://github.com/luisbusta' },
];
export const href = (path = '') => import.meta.env.BASE_URL + path;
export const projects = async () =>
  (await getCollection('projects', entry => !entry.data.draft))
    .sort((a,b) => a.data.order - b.data.order);
export const posts = async () =>
  (await getCollection('journal', entry => !entry.data.draft))
    .sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
