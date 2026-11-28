import type { Express, Response } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import {
  listing,
  blocked,
  hash,
  fail,
  id,
  transaction,
  uuid,
  wrap,
  type DB,
} from "./common.js";
import { practiceShelf, type Stage } from "../src/practice-types.js";

const kinds = z.enum(["purchase", "trade", "message"]);
const method = z.enum(["pickup", "shipping"]);
const bodyText = z.string().trim().min(1).max(1000);
const practiceItem = z.union([
  id,
  z.enum(["tote", "speaker", "book", "jacket", "cap"]),
]);
const termsSchema = z
  .object({
    offeredIds: z.array(practiceItem).min(1).max(10),
    requestedIds: z.array(id).min(1).max(10),
    cashCents: z.number().int().min(-500000).max(500000).default(0),
  })
  .strict();
const start = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("message"),
      listingId: id,
      requestId: id,
      body: bodyText,
    })
    .strict(),
  z
    .object({
      kind: z.literal("purchase"),
      listingId: id,
      requestId: id,
      method,
    })
    .strict(),
  z
    .object({
      kind: z.literal("trade"),
      listingId: id,
      requestId: id,
      method,
      offered: practiceItem.optional(),
      terms: termsSchema.optional(),
    })
    .strict(),
]);
const action = z
  .object({
    version: z.number().int().positive(),
    action: z.enum([
      "message",
      "seller",
      "counter",
      "accept",
      "cancel",
      "dispatch",
      "arrive",
      "collect",
      "complete",
    ]),
    body: bodyText.optional(),
    terms: termsSchema.optional(),
    method: method.optional(),
  })
  .strict();
const summary = `SELECT s.id,s.listing_id AS "listingId",l.title,l.code,p.name AS seller,s.kind,s.state,s.method,s.price_cents AS "priceCents",s.offer,s.version
 FROM catalog_practice s JOIN listings l ON l.id=s.listing_id JOIN profiles p ON p.id=l.owner_id`;

async function target(
  db: DB,
  listingId: string,
  actor: string,
  existingActivity = false,
) {
  const row = (
    await db.query(
      `SELECT l.id,l.title,l.owner_id,l.price_cents,l.condition,l.code FROM listings l JOIN profiles p ON p.id=l.owner_id
    WHERE l.id=$1 AND l.is_demo AND p.is_demo AND l.status='active' AND p.status='active' AND NOT l.is_hidden AND NOT l.demo_disabled AND ($2 OR NOT l.catalog_retired) AND l.published_at IS NOT NULL FOR SHARE OF l,p`,
      [listingId, existingActivity],
    )
  ).rows[0];
  if (!row || (await blocked(db, actor, row.owner_id)))
    fail(404, "This listing is unavailable.", "NOT_FOUND");
  return row;
}
async function snapshotPracticeOffer(
  db: DB,
  actor: string,
  seller: string,
  terms: z.infer<typeof termsSchema>,
) {
  const { offeredIds, requestedIds, cashCents } = terms;
  if (
    new Set([...offeredIds, ...requestedIds]).size !==
    offeredIds.length + requestedIds.length
  )
    fail(400, "Each item can appear only once.");
  const memberIds = offeredIds.filter(
    (key) => !Object.hasOwn(practiceShelf, key),
  );
  const rows = (
    await db.query(
      `SELECT id, code, title, price_cents AS "priceCents" FROM listings
     WHERE status='active' AND NOT is_hidden AND published_at IS NOT NULL AND
     ((id=ANY($1::uuid[]) AND owner_id=$2 AND trade_enabled AND NOT is_demo)
      OR (id=ANY($3::uuid[]) AND owner_id=$4 AND is_demo AND NOT demo_disabled AND NOT catalog_retired))
     ORDER BY id FOR SHARE`,
      [memberIds, actor, requestedIds, seller],
    )
  ).rows;
  const offered = offeredIds.map((key) =>
    Object.hasOwn(practiceShelf, key)
      ? { id: key, ...practiceShelf[key] }
      : rows.find((row) => row.id === key),
  );
  const requested = requestedIds.map((key) =>
    rows.find((row) => row.id === key),
  );
  if ([...offered, ...requested].some((item) => !item))
    fail(400, "A shelf item is unavailable. Review your offer.");
  return { ...offered[0], terms: { offered, requested, cashCents } };
}
async function recordMessage(
  db: DB,
  session: string,
  version: number,
  text: string,
  item: { title: string; condition: string; code: string },
) {
  let reply = `You can buy ${item.title} or make a trade offer from slot ${item.code}. Which would you like to try?`;
  if (/condition|wear|used|new/i.test(text))
    reply = `The condition listed for ${item.title} is “${item.condition}”. You can see the photo and details on the listing.`;
  else if (/ship|deliver|pick\s?up|meet/i.test(text))
    reply =
      "You can choose shipping or local pickup at checkout. I can walk through either in this simulation.";
  else if (/available|still|hello|hey|hi\b/i.test(text))
    reply = `Yes, ${item.title} is available for purchase or trade.`;
  await db.query(
    "INSERT INTO catalog_practice_messages(practice_id,version,body,reply) VALUES($1,$2,$3,$4)",
    [session, version, text, reply],
  );
}
export function registerCatalogPractice(
  app: Express,
  pool: Pool,
  requireUser: (res: Response) => string,
) {
  app.get(
    "/api/practice",
    wrap(async (req, res) => {
      const actor = requireUser(res),
        kind = kinds.parse(req.query.kind),
        listingId = id.optional().parse(req.query.listingId);
      const rows = await pool.query(
        summary +
          ` WHERE s.actor_id=$1 AND s.kind=$2 AND ($3::uuid IS NULL OR s.listing_id=$3)
      AND l.is_demo AND p.is_demo AND l.status='active' AND l.published_at IS NOT NULL AND NOT l.is_hidden AND NOT l.demo_disabled AND p.status='active'
      AND NOT EXISTS(SELECT 1 FROM blocks b WHERE (b.user_id=$1 AND b.target_id=p.id) OR (b.user_id=p.id AND b.target_id=$1))
      ORDER BY s.updated_at DESC,s.id DESC`,
        [actor, kind, listingId ?? null],
      );
      res.json({ items: rows.rows });
    }),
  );
  app.post(
    "/api/practice",
    wrap(async (req, res) => {
      const actor = requireUser(res),
        b = start.parse(req.body);
      const session = await transaction(pool, async (db) => {
        // Serialize starts per shopper so a retried checkout or two tabs share the open session.
        await db.query("SELECT pg_advisory_xact_lock(hashtextextended($1,0))", [
          "catalog-practice:" + actor,
        ]);
        const item = await target(db, b.listingId, actor);
        const startHash = hash(b);
        const previous = (
          await db.query(
            `SELECT id,listing_id,kind,start_key,start_hash FROM catalog_practice WHERE actor_id=$1 AND (start_key=$2 OR
        (listing_id=$3 AND kind=$4 AND state NOT IN ('complete','canceled'))) ORDER BY (start_key=$2) DESC LIMIT 1`,
            [actor, b.requestId, b.listingId, b.kind],
          )
        ).rows[0];
        if (previous) {
          if (previous.listing_id !== b.listingId || previous.kind !== b.kind)
            fail(409, "This request has already been used.");
          if (previous.start_key !== b.requestId)
            fail(
              409,
              "There is already an open " +
                (b.kind === "message"
                  ? "conversation"
                  : b.kind === "trade"
                    ? "trade"
                    : "order") +
                " for this listing. Reopen it from your activity.",
              "ALREADY_OPEN",
            );
          if (previous.start_hash && previous.start_hash !== startHash)
            fail(
              409,
              "This request was used for different terms.",
              "IDEMPOTENCY_CONFLICT",
            );
          return previous.id;
        }
        let offer = null;
        if (b.kind === "trade") {
          if (!b.terms && !b.offered)
            fail(400, "Choose what you want to offer.");
          offer = await snapshotPracticeOffer(
            db,
            actor,
            item.owner_id,
            b.terms ?? {
              offeredIds: [b.offered!],
              requestedIds: [item.id],
              cashCents: 0,
            },
          );
        }
        if (b.kind === "purchase" && item.price_cents === null)
          fail(409, "This item has no purchase price.");
        const newId = uuid();
        await db.query(
          `INSERT INTO catalog_practice(id,actor_id,listing_id,kind,state,method,price_cents,offer,start_key,start_hash)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
          [
            newId,
            actor,
            item.id,
            b.kind,
            b.kind === "message"
              ? "conversation"
              : b.kind === "trade"
                ? "offered"
                : "confirmed",
            b.kind === "message" ? null : b.method,
            item.price_cents,
            offer,
            b.requestId,
            startHash,
          ],
        );
        if (b.kind === "message")
          await recordMessage(db, newId, 1, b.body, item);
        return newId;
      });
      res.json({ id: session });
    }),
  );
  app.get(
    "/api/practice/:id",
    wrap(async (req, res) => {
      const actor = requireUser(res),
        key = id.parse(req.params.id);
      const detail = await transaction(pool, async (db) => {
        const session = (
          await db.query(
            summary + " WHERE s.id=$1 AND s.actor_id=$2 FOR SHARE OF s",
            [key, actor],
          )
        ).rows[0];
        if (!session) fail(404, "Activity not found.", "NOT_FOUND");
        await target(db, session.listingId, actor, true);
        const messages = (
          await db.query(
            "SELECT version,body,reply FROM catalog_practice_messages WHERE practice_id=$1 ORDER BY version",
            [key],
          )
        ).rows;
        return {
          session,
          messages,
          listing: await listing(db, session.listingId, actor),
        };
      });
      res.json(detail);
    }),
  );
  app.post(
    "/api/practice/:id",
    wrap(async (req, res) => {
      const actor = requireUser(res),
        key = id.parse(req.params.id),
        b = action.parse(req.body);
      await transaction(pool, async (db) => {
        const s = (
          await db.query(
            "SELECT * FROM catalog_practice WHERE id=$1 AND actor_id=$2 FOR UPDATE",
            [key, actor],
          )
        ).rows[0];
        if (!s) fail(404, "Activity not found.", "NOT_FOUND");
        const item = await target(db, s.listing_id, actor, true);
        if (s.version !== b.version)
          fail(
            409,
            "This activity changed. Review its latest status.",
            "STALE_ACTIVITY",
          );
        let next: Stage;
        if (b.action === "message" && s.kind === "message" && b.body) {
          await recordMessage(db, key, s.version + 1, b.body, item);
          next = "conversation";
        } else if (
          b.action === "counter" &&
          s.kind === "trade" &&
          s.state === "countered" &&
          b.terms &&
          b.method
        ) {
          const offer = await snapshotPracticeOffer(
            db,
            actor,
            item.owner_id,
            b.terms,
          );
          await db.query(
            "UPDATE catalog_practice SET offer=$2,method=$3 WHERE id=$1",
            [key, offer, b.method],
          );
          next = "offered";
        } else if (b.action === "seller" && s.state === "offered") {
          const sum = (items: { priceCents: number | null }[]) =>
            items.reduce((n, it) => n + (it.priceCents ?? 0), 0);
          const terms = s.offer?.terms;
          const less = terms
            ? sum(terms.offered) + terms.cashCents < sum(terms.requested)
            : s.offer?.priceCents != null && s.offer.priceCents < s.price_cents;
          next = s.method === "shipping" && less ? "countered" : "confirmed";
        } else if (b.action === "accept" && s.state === "countered")
          next = "confirmed";
        else if (
          b.action === "cancel" &&
          ["offered", "countered", "confirmed"].includes(s.state)
        )
          next = "canceled";
        else if (b.action === "dispatch" && s.state === "confirmed")
          next = s.method === "shipping" ? "transit" : "ready";
        else if (b.action === "arrive" && s.state === "transit")
          next = "received";
        else if (
          (b.action === "collect" && s.state === "ready") ||
          (b.action === "complete" && s.state === "received")
        )
          next = "complete";
        else
          fail(
            409,
            "This action is unavailable at this stage.",
            "INVALID_STAGE",
          );
        await db.query(
          "UPDATE catalog_practice SET state=$2,method=CASE WHEN $3 THEN 'pickup' ELSE method END,version=version+1,updated_at=now() WHERE id=$1",
          [key, next, b.action === "accept"],
        );
      });
      res.json({ ok: true });
    }),
  );
}
