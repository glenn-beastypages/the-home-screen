import { useRef, useState } from "react";
import { api, requestId, type Listing, type Page, type Slot } from "./api";
import { PickerSide } from "./trade-offer";
import { ExchangeMark } from "./exchange-object";
import { OfferCash, useOfferCash } from "./offer-cash";
import { ErrorBox, Loading, useApp, useResource } from "./ui";
import { DeliveryMethodPicker } from "./shipping";
import { practiceShelf, type Method, type Practice } from "./practice-types";

export function PracticeOffer({
  item,
  session,
  excludedIds = [],
  onSaved,
}: {
  item: Listing;
  session?: Practice;
  excludedIds?: string[];
  onSaved?: () => void;
}) {
  const { go } = useApp();
  const inventory = useResource<{ slots: Slot[] }>("/me/inventory");
  const shelf = useResource<Page<Listing>>(
    "/listings?seller=" + encodeURIComponent(item.owner.id) + "&limit=78",
  );
  const prior = session?.offer?.terms;
  const [offered, setOffered] = useState<string[] | null>(
    prior?.offered
      .map((it) => it.id)
      .filter((id) => !excludedIds.includes(id)) ?? null,
  );
  const [requested, setRequested] = useState(
    prior?.requested
      .map((it) => it.id)
      .filter((id) => !excludedIds.includes(id)) ?? [item.id],
  );
  const [method, setMethod] = useState<Method>(session ? "pickup" : "shipping");
  const cash = useOfferCash(prior?.cashCents ?? 0);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const key = useRef(requestId());
  if (inventory.loading || shelf.loading) return <Loading />;
  if (inventory.error || shelf.error)
    return (
      <ErrorBox
        error={inventory.error || shelf.error}
        retry={() => {
          inventory.reload();
          shelf.reload();
        }}
      />
    );
  const owned =
    inventory.data?.slots.flatMap(({ listing }) =>
      listing &&
      listing.status === "active" &&
      !listing.isHidden &&
      listing.tradeEnabled
        ? [listing]
        : [],
    ) ?? [];
  const samples = Object.entries(practiceShelf)
    .filter(
      ([id]) => !owned.length || prior?.offered.some((it) => it.id === id),
    )
    .map(([id, sample]): Listing => ({
      ...item,
      ...sample,
      id,
      photos: [],
      condition: "Practice item",
    }));
  const mine = [...owned, ...samples];
  const theirs = (shelf.data?.items ?? []).filter(
    (it) =>
      it.isDemo && it.owner.id === item.owner.id && it.status === "active",
  );
  const legacy =
    session?.offer && !prior
      ? mine.find(
          (it) =>
            it.code === session.offer?.code && it.title === session.offer.title,
        )
      : undefined;
  const ownIds =
    offered ??
    (session && !prior
      ? legacy
        ? [legacy.id]
        : []
      : [mine[0]?.id].filter(Boolean));
  const yours = mine.filter((it) => ownIds.includes(it.id)),
    wants = theirs.filter((it) => requested.includes(it.id));
  const toggle = (ids: string[], id: string) =>
    ids.includes(id) ? ids.filter((key) => key !== id) : [...ids, id];
  const staleItems =
    yours.length !== ownIds.length || wants.length !== requested.length;
  const ready = !!yours.length && !!wants.length && !staleItems && cash.valid;
  return (
    <form
      className="form practice-bundle"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!ready || busy) return;
        setBusy(true);
        setError("");
        try {
          const terms = {
            offeredIds: ownIds,
            requestedIds: requested,
            cashCents: cash.cents,
          };
          if (session) {
            await api("/practice/" + session.id, "POST", {
              action: "counter",
              version: session.version,
              method,
              terms,
            });
            onSaved?.();
          } else {
            const { id } = await api<{ id: string }>("/practice", "POST", {
              kind: "trade",
              listingId: item.id,
              method,
              terms,
              requestId: key.current,
            });
            go("/practice/" + id);
          }
        } catch (e) {
          setError((e as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="swap-sides exchange-spread">
        <PickerSide
          title="Your items"
          items={mine}
          selected={yours}
          onToggle={(it) => setOffered(toggle(ownIds, it.id))}
          codeLookup
          cash={Math.max(0, cash.cents)}
        />
        <ExchangeMark />
        <PickerSide
          title="Their items"
          items={theirs}
          selected={wants}
          onToggle={(it) => setRequested(toggle(requested, it.id))}
          codeLookup
          cash={Math.max(0, -cash.cents)}
        />
      </div>
      {staleItems && (
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setOffered(yours.map((it) => it.id));
            setRequested(wants.map((it) => it.id));
          }}
        >
          Remove unavailable items
        </button>
      )}
      <small>
        Totals use listing prices.
        {!owned.length && " Sample items are available on your practice shelf."}
      </small>
      {!staleItems && (
        <OfferCash cash={cash} yours={yours} theirs={wants} simulated />
      )}
      <DeliveryMethodPicker method={method} onChange={setMethod} />
      {error && <ErrorBox error={error} />}
      <button className="button" disabled={!ready || busy}>
        {session ? "Send counteroffer" : "Send trade offer"}
      </button>
    </form>
  );
}
