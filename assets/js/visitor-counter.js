import { worldPopulation } from './world-population.js';

const TEMPLATE = `
  <style>
    :host {
      display: block;
      margin-top: 3rem;
      text-align: center;
      font-size: 0.875rem;
    }

    .digits {
      display: inline-flex;
      gap: 2px;
      margin-top: 0.25rem;
      padding: 3px;
      background: #000;
      border: 2px inset #999;
    }

    .digits > span {
      padding: 0.15em 0.2em;
      font: bold clamp(1rem, 5vw, 1.5rem) / 1 "Courier New", Courier, monospace;
      color: #fff;
      /* The seam across the middle of an odometer wheel */
      background: linear-gradient(#444, #111 48%, #000 50%, #111 52%, #333);
    }

    .readout {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  </style>
  <div>You are visitor number</div>
  <div class="digits" aria-hidden="true"></div>
  <span class="readout"></span>
`;

// A web 1.0 hit counter that counts the world population instead of visits.
class VisitorCounter extends HTMLElement {
  #digits;
  #readout;
  #shown;
  #timer;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = TEMPLATE;
    this.#digits = this.shadowRoot.querySelector('.digits');
    this.#readout = this.shadowRoot.querySelector('.readout');
  }

  connectedCallback() {
    this.#render();
    this.#timer = setInterval(() => this.#render(), 100);
  }

  disconnectedCallback() {
    clearInterval(this.#timer);
  }

  #render() {
    const population = worldPopulation();
    const digits = String(population);
    if (digits === this.#shown) return;
    this.#shown = digits;

    this.#digits.replaceChildren(
      ...[...digits].map((digit) => {
        const span = document.createElement('span');
        span.textContent = digit;
        return span;
      }),
    );
    // Screen readers get the number in words, not ten separate digits
    this.#readout.textContent = population.toLocaleString('en-GB');
  }
}

customElements.define('visitor-counter', VisitorCounter);
