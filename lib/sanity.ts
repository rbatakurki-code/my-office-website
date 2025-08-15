import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: 't1vqs3ec',     // 🔁 replace from Sanity project
  dataset: 'production',
  apiVersion: '2023-01-01',
  useCdn: true,
});
