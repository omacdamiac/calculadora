import { newE2EPage } from '@stencil/core/testing';

describe('my-display', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<my-display></my-display>');

    const element = await page.find('my-display');
    expect(element).toHaveClass('hydrated');
  });
});
