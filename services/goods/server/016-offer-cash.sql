-- Signed from the original sender's perspective. A negotiated term never creates a payment.
ALTER TABLE trade_offers ADD COLUMN agreed_cash_cents integer NOT NULL DEFAULT 0
  CHECK (agreed_cash_cents BETWEEN -500000 AND 500000 AND (fulfillment <> 'shipping' OR agreed_cash_cents = 0));
ALTER TABLE catalog_practice ADD COLUMN start_hash text;
