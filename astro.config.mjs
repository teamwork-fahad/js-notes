import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'AppXwinD Technology',
      sidebar: [
        {
          label: 'JavaScript',
          items: [
            { label: 'DOM', autogenerate: { directory: 'javascript/dom' } },
          ],
        },
      ],
    }),
  ],
});
