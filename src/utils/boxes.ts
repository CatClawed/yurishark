import { defineMdastPlugin } from 'satteri';

const element = (hName: string, className?: string) => ({
  hName,
  ...(className && { hProperties: { className: [className] } }),
});

const line = (value: string, hName: string, className?: string) => ({
  type: 'paragraph' as const,
  data: element(hName, className),
  children: [{ type: 'text' as const, value }],
});

export const boxes = defineMdastPlugin({
  name: 'boxes',
  // Stops "10:30" from being read as a directive
  textDirective(node) {
    if (!node.children?.length && !Object.keys(node.attributes ?? {}).length) {
      return { type: 'text', value: ':' + node.name };
    }
  },
  containerDirective(node, ctx) {
    if (node.name === 'yuri') {
      ctx.setProperty(node, 'data', element('div', 'level-of-yuri'));
      ctx.prependChild(node, line('Level of Yuri', 'p', 'box-title'));
    }

    if (node.name === 'spoiler') {
      ctx.setProperty(node, 'data', element('details', 'spoiler'));
      const first = node.children[0];
      // [Text in brackets] becomes the summary
      if (first?.data && 'directiveLabel' in first.data) ctx.setProperty(first, 'data', element('summary'));
      else ctx.prependChild(node, line('Spoilers', 'summary'));
    }
  },
});