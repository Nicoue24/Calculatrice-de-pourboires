document.addEventListener('DOMContentLoaded', () => {
  const billInput = document.getElementById('billAmount') as HTMLInputElement;
  const tipButtons = document.querySelectorAll('.tip-btn');
  const customTipInput = document.getElementById('customTip') as HTMLInputElement;
  const numPeopleInput = document.getElementById('numPeople') as HTMLInputElement;
  const tipPerPersonEl = document.getElementById('tipPerPerson')!;
  const totalPerPersonEl = document.getElementById('totalPerPerson')!;
  const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;
  const errorMsg = document.getElementById('errorMsg')!;
  const confirmModal = document.getElementById('confirmModal')!;
  const cancelReset = document.getElementById('cancelReset')!;
  const confirmReset = document.getElementById('confirmReset')!;

  let billValue = 0;
  let tipPercent = 0;
  let numPeople = 1;

  function calculate() {
    // Reset error message
    errorMsg.classList.add('hidden');
    errorMsg.textContent = '';

    if (numPeople <= 0) {
      errorMsg.textContent = "Le nombre de personnes doit être supérieur à 0";
      errorMsg.classList.remove('hidden');
      numPeopleInput.setAttribute('aria-invalid', 'true');
      numPeopleInput.setAttribute('aria-describedby', 'errorMsg');
      tipPerPersonEl.textContent = '0';
      totalPerPersonEl.textContent = '0';
      return;
    }

    if (billValue < 0) {
      errorMsg.textContent = "Le montant de l'addition ne peut pas être négatif";
      errorMsg.classList.remove('hidden');
      billInput.setAttribute('aria-invalid', 'true');
      billInput.setAttribute('aria-describedby', 'errorMsg');
      return;
    }

    if (tipPercent < 0) {
      errorMsg.textContent = "Le pourboire ne peut pas être négatif";
      errorMsg.classList.remove('hidden');
      customTipInput.setAttribute('aria-invalid', 'true');
      customTipInput.setAttribute('aria-describedby', 'errorMsg');
      tipPerPersonEl.textContent = '0';
      totalPerPersonEl.textContent = '0';
      return;
    }

    // Reset ARIA invalid states if everything is fine
    billInput.setAttribute('aria-invalid', 'false');
    numPeopleInput.setAttribute('aria-invalid', 'false');
    customTipInput.setAttribute('aria-invalid', 'false');

    if (billValue > 0 && numPeople > 0) {
      const totalTip = billValue * (tipPercent / 100);
      const totalAmount = billValue + totalTip;
      
      const tipPerPerson = totalTip / numPeople;
      const totalPerPerson = totalAmount / numPeople;

      tipPerPersonEl.textContent = Math.round(tipPerPerson).toString();
      totalPerPersonEl.textContent = Math.round(totalPerPerson).toString();
    } else {
      tipPerPersonEl.textContent = '0';
      totalPerPersonEl.textContent = '0';
    }
  }

  function clearActive() {
    tipButtons.forEach(btn => {
      btn.classList.remove('active-tip');
      btn.setAttribute('aria-pressed', 'false');
    });
    customTipInput.classList.remove('active-tip');
  }

  billInput.addEventListener('input', (e) => {
    billValue = parseFloat((e.target as HTMLInputElement).value) || 0;
    calculate();
  });

  tipButtons.forEach(button => {
    button.addEventListener('click', () => {
      clearActive();
      button.classList.add('active-tip');
      button.setAttribute('aria-pressed', 'true');
      customTipInput.value = '';
      tipPercent = parseFloat((button as HTMLElement).dataset.tip || '0');
      calculate();
    });
  });

  customTipInput.addEventListener('input', (e) => {
    clearActive();
    const val = (e.target as HTMLInputElement).value;
    if (val !== '') {
      customTipInput.classList.add('active-tip');
    }
    tipPercent = parseFloat(val) || 0;
    calculate();
  });

  numPeopleInput.addEventListener('input', (e) => {
    numPeople = parseInt((e.target as HTMLInputElement).value) || 0;
    calculate();
  });

  resetBtn.addEventListener('click', () => {
    confirmModal.classList.add('modal-open');
  });

  cancelReset.addEventListener('click', () => {
    confirmModal.classList.remove('modal-open');
  });

  confirmReset.addEventListener('click', () => {
    billInput.value = '';
    customTipInput.value = '';
    numPeopleInput.value = '1';
    billValue = 0;
    tipPercent = 0;
    numPeople = 1;
    clearActive();
    calculate();
    confirmModal.classList.remove('modal-open');
  });

  // Close modal on escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && confirmModal.classList.contains('modal-open')) {
      confirmModal.classList.remove('modal-open');
    }
  });
});
