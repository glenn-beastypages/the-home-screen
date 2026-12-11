# Batch 154 · December 10, 2026

- Added nine individual listings and six branches across Pints of Joy and Teriyaki City Grill. Gamsa Sushi opens the new Omakase category and also appears in More Sushi. The branch pages link to their current locations and menus.
- Added 63 credited video excerpts. Pakaoma’s previously published clip by @foodandsachi already covers the 64th link. The reel sent after Gamsa’s listing features Toyitos Mini Bites and links to that business.
- Added seven creator tiles and updated the artwork for Grace N’ Grub, Jonny’s Italian Ice, and @hella._local.mo.
- Used the businesses’ own artwork for El Rincon de Rita and Whisper. Char’s and Whisper both have current websites. Teriyaki City Grill’s Pleasanton branch page and footer give different suite numbers, so its listing links to the branch page and shows the verified street address.

[Source and artwork ledger](../research/roster/batch154.json) · [Clip credits](../public/clips/CREDITS.md)

## Review playback

Glenn’s December 10 message (256611) reports Play moving the page down through consecutive reviews. With an uncached poster, the existing video frame grew from 0 to 630 CSS pixels in Chrome and from 181 to 465 on iPhone WebKit. The review video now reserves its 9:16 frame before either the poster or metadata loads and contains the full image. Native playback controls remain unchanged.

`tools/audit-review-playback.mjs` clicks/taps the native Play control on the first, second, then first review again at Noodle Dynasty, Cali Alley and Phoebe’s creator page. It delays uncached posters, checks the frame and scroll position, checks playback actually advances, verifies the selected review stays open and the previous player stops on switching. The unchanged live build fails the collapsed-frame regression; the updated local build passes in Chrome and iPhone WebKit.

The full host and BSTY Goods production build passes. Batch checks cover 63 clips, 21 artwork assets, 15 listings, seven directory paths and 147 media hashes; Chrome directory/Goods checks and the complete iPhone run pass. The data audit still reports the same 18 pre-existing film-count errors as the prior release, with no new errors. Existing directory seats are unchanged.

The complete native-control Chrome audit passes with macOS sleep prevented: all 63 clips, 21 artwork assets, 15 listings, seven directory paths and Goods layout checks, followed by 147 media hash comparisons. Interrupted earlier runs coincided with macOS idle-sleep records. Native iPhone playback coverage reaches all 63 clips across the resumed runs.

Render twice failed before the application build while cloning the repository (`curl 28`, less than 100000 bytes/sec for 180 seconds, early EOF). The source pack is 3.76 GiB. `.gitattributes` disables cross-file delta searches for encoded MP4/MOV files, as supported by [Git's packing attributes](https://git-scm.com/docs/gitattributes#_packing_objects). Source and media bytes remain unchanged. The following deployment will establish whether this helps the provider download.
