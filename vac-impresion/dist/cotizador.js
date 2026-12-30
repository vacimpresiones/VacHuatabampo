(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const quote = byId('cotizador');
  const form = byId('quote-form');
  const fields = form.elements;
  const steps = form.querySelectorAll('[data-step]');
  const progress = quote.querySelectorAll('.progress i');
  const copyLabel = byId('copy').querySelector('span');
  const error = byId('form-error');
  const maxQuantity = 10 ** fields.quantity.maxLength - 1;
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Hermosillo' });
  let step = 1;
  let invalidField;
  let message = '';

  // The same product IDs connect the six starting choices and the catalog.
  const products = {
    lonas: ['lonas', 'Lona impresa', 'Acabado', 'Ojillos y dobladillo', 'Solo ojillos', 'Solo dobladillo', 'Sin acabado'],
    vinil: ['vinil', 'Vinil impreso o de corte', 'Tipo de vinil', 'Impreso', 'De corte'],
    microperforado: ['vinil', 'Vinil microperforado', 'Superficie', 'Ventana', 'Aparador', 'Vehículo'],
    rotulacion: ['rotulacion', 'Rotulación', 'Superficie', 'Vehículo', 'Fachada', 'Vitrina', 'Muro'],
    luminosos: ['anuncios', 'Anuncio luminoso', 'Ubicación', 'Interior', 'Exterior'],
    espectaculares: ['anuncios', 'Espectacular', 'Estructura', 'Ya tengo estructura', 'Necesito estructura'],
    senalizacion: ['anuncios', 'Señalización', 'Uso', 'Informativa', 'Direccional', 'Seguridad'],
    caballetes: ['anuncios', 'Caballete publicitario', 'Impresión', 'Una cara', 'Dos caras'],
    letras: ['letras', 'Letras o números 3D', 'Material', 'Acrílico', 'Aluminio'],
    logos: ['letras', 'Logotipo 3D', 'Material', 'Acrílico', 'Aluminio'],
    otro: ['otros', 'Otro producto', 'Uso', 'Interior', 'Exterior', 'Ambos'],
    banderas: ['otros', 'Bandera publicitaria', 'Uso', 'Interior', 'Exterior', 'Ambos'],
    coroplast: ['otros', 'Figuras en coroplast', 'Uso', 'Interior', 'Exterior', 'Ambos'],
    laser: ['otros', 'Corte y grabado láser', 'Servicio', 'Solo corte', 'Solo grabado', 'Corte y grabado'],
  };

  function updateDetails() {
    const id = fields.variant.value;
    const [, , label, ...options] = products[id];
    byId('custom-product').hidden = id !== 'otro';
    fields.custom.disabled = id !== 'otro';
    fields.custom.required = id === 'otro';
    byId('finish-label').textContent = label;
    fields.finish.replaceChildren(new Option('Necesito recomendación'), ...options.map(text => new Option(text)));
  }

  function chooseCategory(id) {
    fields.variant.replaceChildren();
    for (const [key, [category, label]] of Object.entries(products)) {
      if (category === fields.product.value) fields.variant.add(new Option(label, key));
    }
    if (id) fields.variant.value = id;
    updateDetails();
  }

  function toggleDimensions() {
    for (const field of [fields.width, fields.height, fields.unit]) {
      field.disabled = fields.unknown.checked;
    }
  }

  function updateCounter() {
    byId('decrease').disabled = Number(fields.quantity.value) <= 1;
    byId('increase').disabled = Number(fields.quantity.value) >= maxQuantity;
  }

  function adjustQuantity(amount) {
    const current = Number(fields.quantity.value);
    fields.quantity.value = Number.isInteger(current) ? Math.min(maxQuantity, Math.max(1, current + amount)) : 1;
    updateCounter();
    clearError();
  }

  function clearError() {
    if (!invalidField) return;
    invalidField.removeAttribute('aria-invalid');
    invalidField.removeAttribute('aria-describedby');
    invalidField = null;
    error.hidden = true;
    error.textContent = '';
  }

  function showError(field, text) {
    invalidField = field;
    error.textContent = text;
    error.hidden = false;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
    field.focus();
  }

  function dimension(field) {
    const value = field.value.trim().replace(',', '.');
    return /^(?:\d+|\d*\.\d+)$/.test(value) && Number(value) > 0 ? value : '';
  }

  function validate() {
    clearError();
    if (step === 2) {
      if (fields.custom.required && !fields.custom.value.trim()) {
        return showError(fields.custom, 'Describe el producto que quieres cotizar.');
      }
      if (!fields.unknown.checked) {
        for (const [field, label] of [[fields.width, 'ancho'], [fields.height, 'alto']]) {
          if (!dimension(field)) {
            return showError(field, 'Escribe un ' + label + ' mayor que cero o marca «Aún no sé las medidas».');
          }
        }
      }
      if (!/^\d+$/.test(fields.quantity.value) || Number(fields.quantity.value) < 1 || Number(fields.quantity.value) > maxQuantity) {
        return showError(fields.quantity, 'Indica una cantidad entera de 1 a ' + maxQuantity + ' piezas.');
      }
    }
    if (step === 3) {
      fields.date.min = today.format();
      if (!fields.date.validity.valid) {
        return showError(fields.date, 'Elige una fecha válida a partir de hoy o deja la fecha en blanco.');
      }
    }
    return true;
  }

  function review() {
    const [ , name, option] = products[fields.variant.value];
    const rows = [
      ['Producto', fields.custom.required ? fields.custom.value.trim() : name],
      ['Medidas', fields.unknown.checked ? 'Por definir' : dimension(fields.width) + ' × ' + dimension(fields.height) + ' ' + fields.unit.value],
      ['Cantidad', String(Number(fields.quantity.value))],
      [option, fields.finish.value],
      ['Diseño', fields.design.value],
      ['Instalación', fields.mount.value],
    ];
    if (fields.referral.value) rows.push(['Cómo conocí a VAC', fields.referral.value]);
    if (fields.date.value) rows.push(['Fecha deseada', fields.date.value.split('-').reverse().join('/')]);
    if (fields.notes.value.trim()) rows.push(['Comentarios', fields.notes.value.trim()]);

    const summary = byId('summary');
    summary.replaceChildren();
    for (const [label, value] of rows) {
      const term = document.createElement('dt');
      term.textContent = label;
      const detail = document.createElement('dd');
      detail.textContent = value;
      summary.append(term, detail);
    }
    message = '¡Hola, VAC! Me gustaría cotizar este proyecto.\n\n' +
      rows.map(([label, value]) => label + ': ' + value).join('\n') +
      '\n\n¿Me pueden confirmar el precio y el tiempo de entrega? ¡Gracias!';
    byId('send').href = 'https://wa.me/526474040838?text=' + encodeURIComponent(message);
  }

  function showStep(number, forceScroll = false) {
    clearError();
    step = number;
    steps.forEach((panel, i) => { panel.hidden = i + 1 !== step; });
    progress.forEach((bar, i) => bar.classList.toggle('complete', i < step));
    byId('step-status').textContent = 'Paso ' + step + ' de ' + steps.length;
    byId('back').hidden = step === 1;
    byId('next').hidden = byId('quote-note').hidden = step === 4;
    byId('next').textContent = step === 3 ? 'Revisar solicitud' : 'Continuar';
    byId('send').hidden = byId('summary-tools').hidden = step !== 4;
    byId('manual-copy').hidden = true;
    copyLabel.textContent = 'Copiar solicitud';
    if (step === 3) fields.date.min = today.format();
    if (step === 4) review();
    if (step === 2 || step === 4) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: step === 2 ? 'quote_details_view' : 'quote_review', product: fields.variant.value });
    }

    byId('question-' + step).focus({ preventScroll: true });
    const bounds = quote.getBoundingClientRect();
    if (forceScroll || bounds.top < document.querySelector('.site-header').offsetHeight || bounds.bottom > window.innerHeight) {
      quote.scrollIntoView({ block: 'start' });
    }
  }

  function reset(id) {
    form.reset();
    if (id) fields.product.value = products[id][0];
    chooseCategory(id);
    toggleDimensions();
    updateCounter();
    byId('summary').replaceChildren();
    byId('send').removeAttribute('href');
    byId('manual-copy').value = '';
    message = '';
    showStep(id ? 2 : 1, true);
  }

  window.cotizarProducto = id => {
    if (Object.hasOwn(products, id)) reset(id);
  };

  form.addEventListener('input', clearError);
  form.addEventListener('change', event => {
    if (event.target.name === 'product') chooseCategory();
    if (event.target === fields.variant) updateDetails();
    if (event.target === fields.unknown) toggleDimensions();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (step < 4 && validate()) showStep(step + 1);
  });
  byId('back').addEventListener('click', () => showStep(step - 1));
  byId('reset-quote').addEventListener('click', () => reset());
  byId('decrease').addEventListener('click', () => adjustQuantity(-1));
  byId('increase').addEventListener('click', () => adjustQuantity(1));
  fields.quantity.addEventListener('input', updateCounter);
  copyLabel.setAttribute('aria-live', 'polite');
  byId('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message);
      copyLabel.textContent = 'Solicitud copiada';
    } catch {
      const manual = byId('manual-copy');
      manual.value = message;
      manual.hidden = false;
      manual.focus();
      manual.select();
      copyLabel.textContent = 'Copia el texto de abajo';
    }
  });

  chooseCategory();
  toggleDimensions();
  updateCounter();
  const requested = new URLSearchParams(location.search).get('producto');
  if (requested) window.cotizarProducto(requested);
})();

