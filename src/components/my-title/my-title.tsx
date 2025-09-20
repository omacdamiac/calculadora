import { Component, Host, Prop, h } from '@stencil/core';

@Component({
  tag: 'my-title',
  styleUrl: 'my-title.scss',
  shadow: true,
})
export class MyTitle {
  @Prop() title: string = '';
  render() {
    return (
      <Host>
        <h2>{ this.title }</h2>
      </Host>
    );
  }
}
