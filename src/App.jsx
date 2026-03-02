import { useState } from 'react'
import InputBox from './assets/InputBox.jsx'
import useCurrencyInfo from './assets/useCurrencyInfo.js'

import './App.css'

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(4))
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-6">
      <div className="w-full max-w-md mx-auto">
        <div className="rounded-2xl bg-white/40 backdrop-blur-md border border-slate-200/30 shadow-lg p-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold text-black">Currency Converter</h1>
            
          </header>

          <form onSubmit={(e) => {
            e.preventDefault();
            convert()
          }} className="space-y-4">
            <div>
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
                onCurrencyChange={(currency) => setFrom(currency)}
                className="border border-slate-200/50"
              />
            </div>

            <div className="flex items-center justify-center relative">
              <button
                type="button"
                className="absolute -top-4 inline-flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white shadow-md border-2 border-white/40 hover:scale-105 transition-transform"
                onClick={swap}
              >
                ↔
              </button>
            </div>

            <div>
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                selectCurrency={to}
                amountDisable={true}
                onCurrencyChange={(currency) => setTo(currency)}
                className="border border-slate-200/50"
              />
            </div>

            <button type="submit" className="w-full py-3 rounded-lg text-white font-medium bg-blue-600 hover:bg-blue-700 transition">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>

            <div className="mt-2 text-center text-sm text-black/60">
              <span className="text-black font-medium mr-1">Result:</span>
              {convertedAmount ? `${convertedAmount} ${to.toUpperCase()}` : ' — '}
            </div>
          </form>

          <footer className="mt-5 text-xs text-black/60 text-center">
            Rates via open.er-api.com
          </footer>
        </div>
      </div>
    </div>
  )
}

export default App
