import { useState } from "react";
import { money, type Listing } from "./api";

type PricedItem = Pick<Listing, "priceCents">;
const maxCashCents = 500000;

export function totalValue(items: readonly PricedItem[]) {
  return {
    cents: items.reduce((total, item) => total + (item.priceCents ?? 0), 0),
    unpriced: items.filter((item) => item.priceCents === null).length,
  };
}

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
      Math.abs(cents) <= maxCashCents);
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
  yours,
  theirs,
  simulated = false,
}: {
  cash: ReturnType<typeof useOfferCash>;
  yours: Listing[];
  theirs: Listing[];
  simulated?: boolean;
}) {
  const [dismissed, setDismissed] = useState("");
  const give = totalValue(yours),
    get = totalValue(theirs);
  const gap = get.cents - give.cents;
  const quote = give.cents + "/" + get.cents;
  const showSuggestion =
    yours.length > 0 &&
    theirs.length > 0 &&
    !give.unpriced &&
    !get.unpriced &&
    gap !== 0 &&
    Math.abs(gap) <= maxCashCents &&
    dismissed !== quote &&
    gap !== cash.cents;
  const amount = money(Math.abs(gap));
  return (
    <div className="offer-cash">
      {showSuggestion && (
        <div
          className="cash-suggestion"
          role="group"
          aria-label="Suggested cash"
        >
          <span>
            {gap > 0 ? "Your" : "Their"} items are{" "}
            <strong>{amount} lower</strong> at listing prices.
          </span>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              cash.setDirection(Math.sign(gap));
              cash.setAmount((Math.abs(gap) / 100).toFixed(2));
              setDismissed(quote);
            }}
          >
            {gap > 0
              ? cash.direction
                ? "Set my cash to "
                : "Add "
              : "Request "}
            {amount}
            {gap < 0 && cash.direction ? " total" : ""}
          </button>
          <button
            type="button"
            className="text-button"
            onClick={() => setDismissed(quote)}
          >
            Skip
          </button>
        </div>
      )}
      <label>
        Cash
        <select
          aria-label="Cash"
          value={cash.direction}
          onChange={(e) => {
            cash.setDirection(Number(e.target.value));
            setDismissed(quote);
          }}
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
              ? "Enter $0.01 to " + money(maxCashCents) + "."
              : simulated
                ? "Practice only. No payment is made."
                : cash.direction > 0
                  ? "You pay your partner at pickup."
                  : "Your partner pays you at pickup."}
          </small>
        </label>
      )}
    </div>
  );
}
