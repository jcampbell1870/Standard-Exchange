'use strict';

const form = document.querySelector('#trade-form');
const market = document.querySelector('#market');
const instrument = document.querySelector('#instrument');
const notional = document.querySelector('#notional');
const currency = document.querySelector('#currency');
const unitPrice = document.querySelector('#unit-price');
const currencyFields = document.querySelectorAll('.fx-only');
const feePreview = document.querySelector('#fee-preview');
const feeHelp = document.querySelector('#fee-help');
const message = document.querySelector('#form-message');
const result = document.querySelector('#result');
const reserveAmounts = new Map();
let reserveTotal = 0;

function formatUsd(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function updateMarket() {
  const isFx = market.value === 'fx';
  currencyFields.forEach((field) => { field.hidden = !isFx; });
  currency.required = isFx;
  unitPrice.required = isFx;
  message.textContent = '';
  result.hidden = true;

  if (market.value === 'stocks') {
    feePreview.textContent = '$5.00 USD';
    feeHelp.textContent = 'Flat fee per simulated penny-stock trade.';
    instrument.placeholder = 'e.g. XYZ (OTC)';
  } else if (isFx) {
    feePreview.textContent = notional.value && Number(notional.value) > 0 ? formatUsd(Number(notional.value) * 0.02) : '2% of trade value';
    feeHelp.textContent = 'Simulated fee: 2% of hypothetical trade value.';
    instrument.placeholder = 'e.g. EUR/USD';
  } else {
    feePreview.textContent = 'Not configured';
    feeHelp.textContent = 'A commodity trading fee was not specified; commodity tickets are unavailable.';
    instrument.placeholder = 'e.g. Gold';
  }
}

market.addEventListener('change', updateMarket);
notional.addEventListener('input', () => {
  if (market.value === 'fx') {
    const amount = Number(notional.value);
    feePreview.textContent = amount > 0 ? formatUsd(amount * 0.02) : '2% of trade value';
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = '';
  result.hidden = true;

  if (market.value === 'commodities') {
    message.textContent = 'Commodity simulation is unavailable until a trading fee and product scope are defined.';
    return;
  }
  if (!form.reportValidity()) return;

  const amount = Number(notional.value);
  if (!Number.isFinite(amount) || amount <= 0) {
    message.textContent = 'Enter a positive trade value.';
    return;
  }

  const ticket = instrument.value.trim().toUpperCase();
  const fee = market.value === 'stocks' ? 5 : amount * 0.02;
  const resultFee = document.querySelector('#result-fee');
  const detail = document.querySelector('#result-detail');
  resultFee.textContent = formatUsd(fee);

  if (market.value === 'fx') {
    const code = currency.value.trim().toUpperCase();
    const price = Number(unitPrice.value);
    if (!Number.isFinite(price) || price <= 0) {
      message.textContent = 'Enter a currency value greater than zero.';
      return;
    }
    if (price < 0.05) {
      const units = fee / price;
      reserveTotal += units;
      reserveAmounts.set(code, (reserveAmounts.get(code) || 0) + units);
      document.querySelector('#reserve-count').textContent = new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format(reserveTotal);
      const reserveList = document.querySelector('#reserve-list');
      reserveList.replaceChildren();
      for (const [reserveCode, reserveUnits] of reserveAmounts) {
        const item = document.createElement('li');
        item.textContent = `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format(reserveUnits)} ${reserveCode}`;
        reserveList.append(item);
      }
      detail.textContent = `${ticket}: ${formatUsd(fee)} is earmarked for the ${code} reserve, equivalent to ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format(units)} ${code} at the entered illustrative rate. This does not execute a conversion or predict a price change.`;
    } else {
      detail.textContent = `${ticket}: the selected currency is not below US$0.05 per unit, so no intervention reserve allocation is simulated.`;
    }
  } else {
    detail.textContent = `${ticket}: flat simulated penny-stock fee. The symbol and ticket are examples only; no order is sent.`;
  }
  result.hidden = false;
});

updateMarket();
