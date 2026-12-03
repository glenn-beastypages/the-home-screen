# Batch 137 · December 2–3, 2026

| Directory update | Placement |
| --- | --- |
| Manakish Oven & Grill | New San Jose listing. The Walnut Creek listing keeps its seat and adds the San Jose link. Mediterranean opens with Manakish. |
| Home Eat | One Chinese directory page for all seven verified locations. |
| La Parrilla Loca | Oakland and Mexican. |
| TeaZenTea | The Brentwood location and Boba. |
| Gusto Mio Focacceria | Walnut Creek and More pizza. |
| Sushi Obsession | Bay Area and Pop-up/Catering, with the official pop-up calendar. |
| ToBang Korean BBQ | Santa Clara and Korean BBQ. |
| Allie McIntosh, Chef Green, and Barbin.ili | Artists, Chefs, and Dancers respectively. |
| Moraga | New city page with a licensed photo of the Saint Mary’s College chapel. |

The visual artists page is now Art. The Artists page is for musicians and includes Allie McIntosh and Lyrics Born. Streetwear takes the clothing brands from BEASTY Goods and their legacy More eats seats. Facet Fine also appears on Boutique, and Looki also appears on Tech. Existing city and Online seats were preserved. MINT.LAB Visuals, STGDesignz, Kyvora AI and Kory Chester received the supplied icon updates.

The source ledger covers 46 reels with original posting credits and the supplied artwork. The Manakish promotional Thanksgiving clip and the Sushi Obsession event coverage are marked as archives. One Newbie portrait has no associated media or account. A missing San Jose screenshot was reconciled using the restaurant’s official address and the reel.

## Purple Ribbon Concierge

The Goods homepage leads to Purple Ribbon Concierge. Closets for a Cause is its program for creator clothing auctions. Collection review is already available. The page explains planned boutique displays, per-item QR tags, online bidding, purple-ribbon fulfillment, and the proposed 9% service fee. The legacy Closets for a Cause URL continues to reach the same page.

The 2 × 3½ inch tag proof has a pin guide and a QR code for a sample live Goods item. The sample uses a wordmark without adopting any of the draft ribbon designs. Print the proof at actual size. For each collection piece, use its own public item URL and scan the printed tag before attaching it to the garment.

```sh
node tools/concierge-hang-tag.mjs 'https://beastypages.com/goods/items/ITEM_UUID' 'Creator Collection' ./item-tag.pdf
```

Replace `ITEM_UUID` with the listing ID from BSTY Goods. Auction bidding and fee collection need a live collection and a separate launch.

[Message and artwork ledger](../research/roster/batch137.json) · [Clip credits](../public/clips/CREDITS.md)

## Release verification

All 46 excerpts played on the live site in desktop Chrome and iPhone WebKit. Both opened the six city tiles, seven Home Eat location links, the Moraga city wallpaper, the updated concierge page, and a Goods listing. A synthetic applicant submitted and withdrew a request on a local copy of the bundled Pages and Goods host. The QR code decoded from the rendered print proof and reached the matching public sample item in Chrome.

[Live verification record](../research/roster/b137-live-verification.json)
