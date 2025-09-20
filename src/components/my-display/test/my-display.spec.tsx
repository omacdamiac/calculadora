import { newSpecPage } from '@stencil/core/testing';
import { MyDisplay } from '../my-display';

describe('my-display', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [MyDisplay],
      html: `<my-display></my-display>`,
    });
    expect(page.root).toEqualHtml(`
      <my-display>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </my-display>
    `);
  });
});
