/** @type {import('stylelint').Config} */
export default {
  customSyntax: 'postcss-scss',
  plugins: ['stylelint-order'],
  rules: {
    /** `@extend` must always come first in a block. */
    'order/order': [[{ type: 'at-rule', name: 'extend' }], { unspecified: 'bottom' }],
  },
};
