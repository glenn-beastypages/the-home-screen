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

The complete native-control Chrome audit passes with macOS sleep prevented: all 63 clips, 21 artwork assets, 15 listings, seven directory paths and Goods layout checks, followed by 147 media hash comparisons. Interrupted earlier runs coincided with macOS idle-sleep records. The complete uninterrupted iPhone WebKit run also passes all 63 clips, 21 artwork assets, 15 listings, seven directory paths, Goods checks and 147 media hashes.

Render repeatedly failed before the application build while cloning the repository (`curl 28`, less than 100000 bytes/sec for 180 seconds, early EOF). The old source pack was 3.76 GiB. Disabling cross-file delta searches for encoded MP4/MOV files in `.gitattributes` was insufficient on its own; the verified build-time restoration below resolved the deployment blocker.

The provider applies its clone timeout before service environment settings, so the two Git timeout variables did not change the failure. Historical clips are now restored during the build from their existing immutable Git commit via `tools/media-archive.json`, with per-file SHA-256 and length verification, bounded retries, and atomic writes. This removes 3.35 GiB from a fresh source checkout without deleting the originals from local disks or Git history, changing public URLs, or moving playback to an external host. New clips continue to be tracked normally.

To replace an archived clip, remove its entry from `tools/media-archive.json` and its exact ignore line in `public/clips/.gitignore`, then commit the replacement as a normal media file. Never change a checksum to suppress a failed download.

Packaging checks: the host and Goods build passes; all 1,520 retained media files match the pinned manifest; clean-folder downloads match the original bytes; a deliberately corrupted clip is repaired and a subsequent run reuses the verified file. The fixed client stylesheet remains `index-sOBs84F7.css`. Production builds refuse to proceed unless every archived clip passes its checksum.

Release packaging evidence: the reduced checkout succeeded under the original strict Git timeout locally. Render checked out `11b500c1363d5b88ff326881689d32f46d3370ae` about 11 seconds after cloning started, restored and verified all 1,520 archived clips, and passed both application builds on December 11 at 06:14 UTC. The archived clips remain served by BEASTY at their existing URLs. `npm run dev:web` also restores them before starting Vite.

The experimental Git timeout overrides were reset to the provider’s original 100000 bytes/sec and 180 seconds without triggering another deployment. The smaller checkout is verified with those limits.

## Verified live release

Render deployment `dep-dcdp0m5ecbis73a7plu0` became live on December 11, 2026 at 06:21:12 UTC with source commit `11b500c1363d5b88ff326881689d32f46d3370ae`. Both the host and Goods health endpoints pass.

Against `https://beastypages.com`, the delayed-poster/native-Play regression passes in installed Chrome and emulated iPhone WebKit on all three multi-review pages. The complete catalog audit also passes in both browsers: all 63 clips play, 21 artwork assets and 15 listings are present, seven directory paths and the Goods layout work, and all 147 media hashes match. Live screenshots were inspected for desktop Cali Alley and phone Noodle Dynasty. These are desktop Chrome and WebKit device-emulation checks, not physical-iPhone verification. No new data-audit errors were introduced; the 18 existing film-count errors remain outside this release.
