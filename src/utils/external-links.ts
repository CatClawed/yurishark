import { SITE_URL } from '@app/consts';
import { defineHastPlugin } from 'satteri';

const SITE = SITE_URL;

export const externalLinks = defineHastPlugin({
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties.href;
      if (typeof href !== 'string') return;

      const url = new URL(href, SITE);
      if (!url.protocol.startsWith('http') || url.hostname === new URL(SITE).hostname) return;

      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener');
    },
  },
});