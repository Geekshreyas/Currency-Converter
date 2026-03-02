import React, { useId } from 'react';

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions,
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  const handleAmount = (e) => {
    const val = e.target.value;
    const parsed = val === '' ? '' : Number(val);
    onAmountChange && onAmountChange(parsed);
  };

  return (
    <div className={`flex items-start gap-4 bg-white/70 rounded-lg p-3 ${className}`}>
      <div className="flex-1 min-w-0">
        <label htmlFor={amountInputId} className="block text-sm font-medium text-black/80 mb-1">
          {label}
        </label>
        <input
          type="number"
          id={amountInputId}
          className="w-full bg-transparent outline-none text-black text-lg placeholder-black/40 py-1"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={handleAmount}
          inputMode="decimal"
          step="any"
        />
      </div>

      <div className="w-40 flex-shrink-0">
        <p className="text-xs text-black/60 mb-1">Currency</p>
        <select
          className="w-full rounded-md px-2 py-1 border border-slate-200 bg-white text-sm outline-none"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions && currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
