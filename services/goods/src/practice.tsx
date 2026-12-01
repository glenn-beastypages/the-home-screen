import { KeepItem, useItemReview, type ItemReview } from "./trade-item-review";
import { DeliveryMethodPicker } from "./shipping";
import { PracticeOffer } from "./practice-offer";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, Package } from "lucide-react";
import { api, ApiError, money, requestId, type Listing } from "./api";
import {
  ErrorBox,
  Link,
  Loading,
  PageTitle,
  Photo,
  useApp,
  useResource,
} from "./ui";
import {
  type PracticeTerms,
  stageLabel,
  type PracticeKind,
  type Method,
  type Practice,
} from "./practice-types";

const kindNames = {
  message: "Conversation",
  purchase: "Order",
  trade: "Trade",
};
const destination = {
  message: "/inbox",
  purchase: "/orders",
  trade: "/trades",
};
const historyTitles = {
  message: "Simulated conversations",
  purchase: "Simulated orders",
  trade: "Simulated trades",
};
export function practicePath(kind: PracticeKind, id: string) {
  return "/practice/new/" + kind + "/" + id;
}
export function PracticeHistory({
  kind,
  tab,
  empty,
}: {
  kind: PracticeKind;
  tab?: string;
  empty?: ReactNode;
}) {
  const { user } = useApp();
  const resource = useResource<{ items: Practice[] }>(
    user ? "/practice?kind=" + kind : null,
  );
  if (resource.error)
    return <ErrorBox error={resource.error} retry={resource.reload} />;
  const items = (resource.data?.items ?? []).filter((row) => {
    if (!tab) return true;
    if (tab === "received") return row.state === "countered";
    if (tab === "sent") return row.state === "offered";
    if (tab === "history") return ["complete", "canceled"].includes(row.state);
    if (tab === "accepted")
      return ["confirmed", "transit", "ready", "received"].includes(row.state);
    return !["complete", "canceled"].includes(row.state);
  });
  if (!items.length) return resource.loading ? null : <>{empty}</>;
  return (
    <section className="practice-history">
      <h2>{historyTitles[kind]}</h2>
      <ul className="order-list">
        {items.map((s) => (
          <li key={s.id}>
            <Link to={"/practice/" + s.id}>
              <strong>
                {s.offer?.terms?.requested[0]?.title ?? s.title}
                {s.offer?.terms && s.offer.terms.requested.length > 1
                  ? ` + ${s.offer.terms.requested.length - 1} more`
                  : ""}
              </strong>
              <span>
                {s.seller} · {stageLabel[s.state]}
              </span>
              <ArrowRight size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
function ItemSummary({ item }: { item: Listing }) {
  return (
    <Link className="practice-item" to={"/items/" + item.id}>
      <Photo listing={item} />
      <div>
        <small>
          {item.owner.name} · {item.code}
        </small>
        <strong>{item.title}</strong>
        <span>{money(item.priceCents)}</span>
      </div>
    </Link>
  );
}
const disclosures: Record<PracticeKind, string> = {
  purchase:
    "This order is simulated. No payment is collected and no handoff takes place.",
  message: "This seller is simulated. Only you can see this conversation.",
  trade:
    "This trade is simulated. Your items stay on your shelf. No shipment or meetup takes place.",
};
export function PracticeStart({
  id,
  kind,
}: {
  id: string;
  kind: PracticeKind;
}) {
  const { user, go, requireUser } = useApp();
  const listing = useResource<{ listing: Listing }>("/listings/" + id);
  const history = useResource<{ items: Practice[] }>(
    user ? "/practice?kind=" + kind + "&listingId=" + id : null,
  );
  const [method, setMethod] = useState<Method>("shipping"),
    [body, setBody] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const startKey = useRef(requestId());
  const active = history.data?.items.find(
    (s) => !["complete", "canceled"].includes(s.state),
  );
  useEffect(() => {
    if (active) go("/practice/" + active.id, true);
  }, [active?.id, go]);
  const item = listing.data?.listing;
  if (listing.loading || (user && history.loading)) return <Loading />;
  if (listing.error || history.error)
    return (
      <ErrorBox
        error={listing.error || history.error}
        retry={() => {
          listing.reload();
          history.reload();
        }}
      />
    );
  if (
    !item?.owner.isDemo ||
    !item.isDemo ||
    item.isHidden ||
    item.status !== "active"
  )
    return <ErrorBox error="This simulated listing is unavailable." />;
  if (active) return <Loading />;
  if (kind === "trade" && user)
    return (
      <article className="practice-page practice-trade">
        <PageTitle title="Make a trade offer" back={"/items/" + id} />
        <p className="practice-note">{disclosures.trade}</p>
        <PracticeOffer item={item} />
      </article>
    );
  const submit = async () => {
    if (!requireUser() || busy) return;
    setBusy(true);
    setError("");
    try {
      const payload = kind === "message" ? { body } : { method };
      const { id: session } = await api<{ id: string }>("/practice", "POST", {
        listingId: id,
        kind,
        requestId: startKey.current,
        ...payload,
      });
      go("/practice/" + session);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <article
      className={
        "practice-page" + (kind === "purchase" ? " purchase-review" : "")
      }
    >
      <PageTitle
        title={
          kind === "message"
            ? "Message seller"
            : kind === "trade"
              ? "Make a trade offer"
              : "Review order"
        }
        back={"/items/" + id}
      />
      <ItemSummary item={item} />
      <p className="practice-note">{disclosures[kind]}</p>
      {!user ? (
        <button className="button" onClick={() => requireUser()}>
          Sign in to continue
        </button>
      ) : (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          {kind === "message" ? (
            <label>
              Your message
              <textarea
                required
                maxLength={1000}
                value={body}
                placeholder="Is this still available?"
                onChange={(e) => setBody(e.target.value)}
              />
            </label>
          ) : (
            <>
              <DeliveryMethodPicker method={method} onChange={setMethod} />
              {kind === "purchase" && (
                <div className="practice-total">
                  <span>Simulated total</span>
                  <strong>{money(item.priceCents)}</strong>
                </div>
              )}
            </>
          )}
          {error && <ErrorBox error={error} />}
          <button
            className="button"
            disabled={busy || (kind === "message" && !body.trim())}
          >
            {kind === "message"
              ? "Send message"
              : kind === "trade"
                ? "Send trade offer"
                : "Place simulated order"}
          </button>
        </form>
      )}
    </article>
  );
}
function PracticeTotals({
  terms,
  review,
}: {
  terms: PracticeTerms;
  review?: ItemReview;
}) {
  const sides = [
    {
      label: "You give",
      items: terms.offered,
      cash: Math.max(0, terms.cashCents),
      linkItems: false,
    },
    {
      label: "You get",
      items: terms.requested,
      cash: Math.max(0, -terms.cashCents),
      linkItems: true,
    },
  ];
  return (
    <div className="practice-terms">
      {sides.map(({ label, items, cash, linkItems }) => {
        const kept = items.filter((it) => !review?.excluded.includes(it.id));
        const total = kept.reduce(
          (sum, item) => sum + (item.priceCents ?? 0),
          cash,
        );
        const unpriced = kept.filter((item) => item.priceCents === null).length;
        return (
          <section key={label}>
            <h3>
              {label} ·{" "}
              {cash || unpriced < kept.length
                ? money(total)
                : "Value not listed"}
              {unpriced > 0 && (cash > 0 || unpriced < kept.length)
                ? ` + ${unpriced} unpriced`
                : ""}
            </h3>
            <ul>
              {items.map((it) => (
                <li
                  key={it.id}
                  data-removed={review?.excluded.includes(it.id) || undefined}
                >
                  <span>
                    {it.code} ·{" "}
                    {linkItems ? (
                      <Link to={"/items/" + it.id}>{it.title}</Link>
                    ) : (
                      it.title
                    )}{" "}
                    ·{" "}
                    {it.priceCents === null ? "Unpriced" : money(it.priceCents)}
                  </span>
                  {review && <KeepItem item={it} review={review} />}
                </li>
              ))}
              {cash > 0 && <li>Cash · {money(cash)}</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
type Detail = {
  session: Practice;
  listing: Listing;
  messages: { version: number; body: string; reply: string }[];
};
export function PracticeDetail({ id }: { id: string }) {
  const { user, requireUser } = useApp();
  const [editingOffer, setEditingOffer] = useState<string>();
  const record = useResource<Detail>(user ? "/practice/" + id : null);
  const [body, setBody] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const s = record.data?.session;
  const offerKey = id + "/" + s?.version;
  const review = useItemReview(offerKey);
  const editing = editingOffer === offerKey;
  if (!user)
    return (
      <button className="button" onClick={() => requireUser()}>
        Sign in to continue
      </button>
    );
  if (record.loading) return <Loading />;
  if (record.error || !s)
    return (
      <ErrorBox
        error={record.error || "Activity unavailable."}
        retry={record.reload}
      />
    );
  async function act(action: string) {
    if (!s || busy) return;
    setBusy(true);
    setError("");
    try {
      await api("/practice/" + id, "POST", {
        version: s.version,
        action,
        ...(action === "message" ? { body } : {}),
      });
      if (action === "message") setBody("");
      record.reload();
    } catch (e) {
      setError((e as Error).message);
      if (e instanceof ApiError && e.status === 409) record.reload();
    } finally {
      setBusy(false);
    }
  }
  const ship = s.method === "shipping";
  const step: Partial<Record<Practice["state"], [string, string, string]>> = {
    offered: [
      "Your offer is with the seller.",
      "See seller response",
      "seller",
    ],
    countered: [
      "The seller proposes the same items and cash with local pickup.",
      "Accept pickup counteroffer",
      "accept",
    ],
    confirmed: ship
      ? [
          "The seller is preparing your package.",
          "Simulate shipment",
          "dispatch",
        ]
      : [
          "The seller is getting your item ready.",
          "Simulate pickup readiness",
          "dispatch",
        ],
    transit: ["Your package is on the way.", "Simulate delivery", "arrive"],
    ready: [
      "The item is ready for your simulated handoff.",
      "Confirm pickup",
      "collect",
    ],
    received: [
      "The package has arrived. Confirm receipt to finish.",
      "Confirm receipt",
      "complete",
    ],
  };
  const next = step[s.state];
  return (
    <article className="practice-page">
      <PageTitle title={kindNames[s.kind]} back={destination[s.kind]} />
      {s.offer?.terms ? (
        <Link
          className="back-link"
          to={"/sellers/" + record.data!.listing.owner.id}
        >
          {s.seller} <ArrowRight size={16} />
        </Link>
      ) : (
        <ItemSummary
          item={{ ...record.data!.listing, priceCents: s.priceCents }}
        />
      )}
      <p className="practice-note">{disclosures[s.kind]}</p>
      {s.kind === "message" ? (
        <>
          <div className="practice-chat" aria-label="Message history">
            {record.data?.messages.map((m) => (
              <div key={m.version}>
                <p>
                  <small>You</small>
                  {m.body}
                </p>
                <p>
                  <small>{s.seller} · Automated reply</small>
                  {m.reply}
                </p>
              </div>
            ))}
          </div>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              void act("message");
            }}
          >
            <label>
              Your message
              <textarea
                required
                maxLength={1000}
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </label>
            <button className="button" disabled={busy || !body.trim()}>
              Send message
            </button>
          </form>
          <div className="actions">
            <Link to={practicePath("purchase", s.listingId)}>
              Buy this item
            </Link>
            <Link to={practicePath("trade", s.listingId)}>
              Make a trade offer
            </Link>
          </div>
        </>
      ) : (
        <>
          {s.offer?.terms && !editing && (
            <>
              {review.excluded.length > 0 && <h2>Your counteroffer draft</h2>}
              <PracticeTotals
                terms={s.offer.terms}
                review={s.state === "countered" ? review : undefined}
              />
            </>
          )}
          {s.offer && !s.offer.terms && (
            <div className="practice-total">
              <span>Your offer</span>
              <strong>
                {s.offer.code} · {s.offer.title}
              </strong>
            </div>
          )}
          <div className="practice-total">
            <span>Fulfillment</span>
            <strong>{ship ? "Shipping" : "Local pickup"}</strong>
          </div>
          {!editing && !review.excluded.length && (
            <section className="practice-status" aria-live="polite">
              {s.state === "complete" ? (
                <Check size={22} />
              ) : (
                <Package size={22} />
              )}
              <div>
                <h2>{stageLabel[s.state]}</h2>
                <p>
                  {next?.[0] ||
                    (s.state === "complete"
                      ? "Your simulated exchange is complete."
                      : "This simulated exchange was canceled.")}
                </p>
                {ship &&
                  ["transit", "received", "complete"].includes(s.state) && (
                    <small>
                      Practice tracking · BSTY-{s.id.slice(0, 8).toUpperCase()}
                    </small>
                  )}
              </div>
            </section>
          )}
          {s.state === "countered" &&
            (editing ? (
              <>
                <PracticeOffer
                  item={record.data!.listing}
                  session={s}
                  excludedIds={review.excluded}
                  onSaved={() => {
                    setEditingOffer(undefined);
                    record.reload();
                  }}
                />
                <button
                  className="text-button"
                  onClick={() => setEditingOffer(undefined)}
                >
                  Back to offer
                </button>
              </>
            ) : (
              <button
                className="button secondary"
                onClick={() => setEditingOffer(offerKey)}
              >
                {review.excluded.length
                  ? "Review counteroffer"
                  : "Change items or cash"}
              </button>
            ))}
          {next && !editing && !review.excluded.length && (
            <button
              className="button"
              disabled={busy}
              onClick={() => void act(next[2])}
            >
              {next[1]}
            </button>
          )}
          {!editing &&
            ["confirmed", "offered", "countered"].includes(s.state) && (
              <button
                className="text-button"
                disabled={busy}
                onClick={() => void act("cancel")}
              >
                {s.state === "countered"
                  ? "Decline counteroffer"
                  : "Cancel " + kindNames[s.kind].toLowerCase()}
              </button>
            )}
          <Link className="back-link" to={destination[s.kind]}>
            {s.kind === "trade" ? "View trades" : "View orders"}{" "}
            <ArrowRight size={16} />
          </Link>
        </>
      )}
      {error && <ErrorBox error={error} />}
    </article>
  );
}
