import { useState } from "react";
import { money } from "./api";

export function useOfferCash(initial = 0) {
  const [direction, setDirection] = useState(Math.sign(initial));
  const [amount, setAmount] = useState(
    initial ? (Math.abs(initial) / 100).toFixed(2) : "",
  );
  const cents = direction * Math.round(Number(amount) * 100);
  const valid =
    !direction ||
    (/^\d+(?:\.\d{1,2})?$/.test(amount) &&
      Math.abs(cents) >= 1 &&
      Math.abs(cents) <= 500000);
  return {
    direction,
    setDirection,
    amount,
    setAmount,
    cents: valid ? cents : 0,
    valid,
  };
}

export function OfferCash({
  cash,
  simulated = false,
}: {
  cash: ReturnType<typeof useOfferCash>;
  simulated?: boolean;
}) {
  return (
    <div className="offer-cash">
      <label>
        Cash
        <select
          aria-label="Cash"
          value={cash.direction}
          onChange={(e) => cash.setDirection(Number(e.target.value))}
        >
          <option value={0}>Items only</option>
          <option value={1}>I’ll add cash</option>
          <option value={-1}>Request cash</option>
        </select>
      </label>
      {cash.direction !== 0 && (
        <label>
          Amount (USD)
          <input
            aria-label="Amount (USD)"
            type="text"
            inputMode="decimal"
            value={cash.amount}
            placeholder="0.00"
            maxLength={9}
            aria-invalid={Boolean(cash.amount) && !cash.valid}
            onChange={(e) => cash.setAmount(e.target.value)}
            required
          />
          <small>
            {cash.amount && !cash.valid
              ? "Enter $0.01 to " + money(500000) + "."
              : simulated
                ? "Practice only. No payment is made."
                : "Pay your trade partner in person at pickup. BSTY does not collect this amount."}
          </small>
        </label>
      )}
    </div>
  );
}
