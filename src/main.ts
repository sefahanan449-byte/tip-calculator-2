import "./style.css";
// ---------- Element lookups ----------
function $<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
}

const billInput = $<HTMLInputElement>("#bill");
const customTipInput = $<HTMLInputElement>("#custom-tip");
const peopleInput = $<HTMLInputElement>("#people");
const billError = $<HTMLSpanElement>("#bill-error");
const peopleError = $<HTMLSpanElement>("#people-error");
const tipAmountEl = $<HTMLParagraphElement>("#tip-amount");
const totalAmountEl = $<HTMLParagraphElement>("#total-amount");
const resetBtn = $<HTMLButtonElement>("#reset");
const tipButtons = document.querySelectorAll<HTMLButtonElement>(".tip-btn");

// ---------- State ----------
let selectedTip = 0; // percent, from a preset button or the custom field

// ---------- Helpers ----------
const formatMoney = (value: number): string => `$${value.toFixed(2)}`;

/** Returns a number, or NaN when the field is empty/invalid. */
const readNumber = (input: HTMLInputElement): number => {
  if (input.value.trim() === "") return NaN;
  return Number(input.value);
};

function setError(input: HTMLInputElement, message: HTMLElement, show: boolean): void {
  message.classList.toggle("hidden", !show);
  input.classList.toggle("ring-2", show);
  input.classList.toggle("ring-danger", show);
}

function clearActiveButtons(): void {
  tipButtons.forEach((btn) => btn.classList.remove("active"));
}

// ---------- Core calculation ----------
function calculate(): void {
  const bill = readNumber(billInput);
  const people = readNumber(peopleInput);

  // Validation: only flag a field as an error when the person typed 0
  setError(billInput, billError, bill === 0);
  setError(peopleInput, peopleError, people === 0);

  const validBill = Number.isFinite(bill) && bill > 0;
  const validPeople = Number.isFinite(people) && people >= 1;

  if (validBill && validPeople) {
    const tipTotal = bill * (selectedTip / 100);
    const tipPerPerson = tipTotal / people;
    const totalPerPerson = (bill + tipTotal) / people;

    tipAmountEl.textContent = formatMoney(tipPerPerson);
    totalAmountEl.textContent = formatMoney(totalPerPerson);
  } else {
    tipAmountEl.textContent = formatMoney(0);
    totalAmountEl.textContent = formatMoney(0);
  }

  updateResetState();
}

function updateResetState(): void {
  const hasInput =
    billInput.value !== "" ||
    peopleInput.value !== "" ||
    customTipInput.value !== "" ||
    selectedTip > 0;
  resetBtn.disabled = !hasInput;
}

// ---------- Event listeners ----------
billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearActiveButtons();
    btn.classList.add("active");
    customTipInput.value = "";
    selectedTip = Number(btn.dataset.tip);
    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  clearActiveButtons();
  const custom = readNumber(customTipInput);
  selectedTip = Number.isFinite(custom) && custom > 0 ? custom : 0;
  calculate();
});

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";
  selectedTip = 0;
  clearActiveButtons();
  calculate();
  billInput.focus();
});

// Block characters that number inputs allow but make no sense here
[billInput, customTipInput, peopleInput].forEach((input) => {
  input.addEventListener("keydown", (e: KeyboardEvent) => {
    if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
  });
});

// Initial render
calculate();