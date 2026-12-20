import './variant-selector.css';

/**
 * Option selector (ring size, chain length, finish) as a radio group.
 * @param {{ label: string, values: string[], value?: string, name?: string, onChange?: (value: string) => void }} options
 * @returns {{ element: HTMLElement, getValue: () => string, setValue: (value: string) => void }}
 */
export function createVariantSelector({ label = 'Option', values = [], value = '', name = 'variant', onChange = () => {} } = {}) {
  const root = document.createElement('fieldset');
  root.className = 'variant-selector';

  const legend = document.createElement('legend');
  legend.className = 'variant-selector__legend md-label-large';
  legend.innerHTML = `${label} <span class="variant-selector__chosen" data-chosen></span>`;

  const list = document.createElement('div');
  list.className = 'variant-selector__options';

  let current = values.includes(value) ? value : values[0] || '';

  values.forEach((item, index) => {
    const id = `${name}-${index}`;
    const wrapper = document.createElement('label');
    wrapper.className = 'variant-option';
    wrapper.htmlFor = id;
    wrapper.innerHTML = `
      <input class="variant-option__input" type="radio" id="${id}" name="${name}" value="${item}" />
      <span class="variant-option__chip">${item}</span>`;
    list.append(wrapper);
  });

  root.append(legend, list);

  const chosenEl = root.querySelector('[data-chosen]');
  const inputs = [...root.querySelectorAll('input')];

  function paint() {
    inputs.forEach((input) => {
      input.checked = input.value === current;
    });
    chosenEl.textContent = current ? `· ${current}` : '';
  }

  list.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    current = event.target.value;
    paint();
    onChange(current);
  });

  paint();

  return {
    element: root,
    getValue: () => current,
    setValue(next) {
      if (values.includes(next)) {
        current = next;
        paint();
      }
    },
  };
}
