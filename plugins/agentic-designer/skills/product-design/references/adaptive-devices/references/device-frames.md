# Starting frame sizes (APPROXIMATE — verify the exact model on the web before final)

| Device class | Frame (w × h, pt/dp) | Notes |
|---|---|---|
| Phone (iPhone standard) | 393 × 852 · Pro Max ≈ 440 × 956 | status bar + home indicator safe areas |
| Phone (Android) | 360–412 × 800–915 | most common: 360 × 800, 412 × 915 |
| Fold — cover screen | ≈ 360–412 wide, tall and narrow | treat as Compact; verify exact model |
| Fold — inner, portrait | ≈ 670–720 × 840 | Medium; nearly square |
| Fold — inner, landscape | ≈ 840 × 670–720 | Expanded; hinge runs vertically (book) |
| Flip — main screen | ≈ 360–412 × 880–920 | tall Compact; tabletop posture = top/bottom halves |
| Flip — cover screen | small (≈ 1.x–4 in) | glanceable widgets only |
| Tablet | 820 × 1180 portrait · 1180 × 820 landscape | Medium / Expanded |
| Web | 1440 × 900 (also check 1280 and 390) | container 1200–1280 |

## 2026 device table (verified 2026-10-27 — re-verify on the web before using any row older than 6 months)
| Device | Screen | Pixels (verified) | Design frame (pt/dp) | Class / notes | Verified |
|---|---|---|---|---|---|
| **iPhone Duo** (Apple, on sale 2026-10-23) | outer 5.4" | 1398 × 2034 px @460 ppi | **466 × 678 pt** (@3x) | Compact; behaves like a normal iPhone | 2026-10-27 |
| iPhone Duo | inner 7.6" (book fold, wide 4:3-ish) | 2670 × 1878 px @430 ppi | ≈ 951 × 669 pt with a ~40 pt fold band (screenshot spec 2007 × 2853 px = 669 × 951 pt; fold band ~40 pt is a simulator reading — confirm in Xcode 27.1 Device Hub simulator) | Regular width; inner screen ignores `supportedInterfaceOrientations` (team-reported); Split View supported | 2026-10-27 |
| **Galaxy Z Fold8** (Samsung, 2026) | cover 5.5" (10:16, wide passport) | 1248 × 1972 px @428 ppi | ≈ 475 × 751 dp (estimate at 2.625×; confirm in Remote Test Lab/emulator) | Compact width but wider than older Folds | 2026-10-27 |
| Galaxy Z Fold8 | inner 7.6" (4:3) | 1848 × 2448 px @403 ppi | ≈ 704 × 933 dp portrait / 933 × 704 landscape (estimate) | Medium/Expanded; landscape 4:3 reads like a small tablet | 2026-10-27 |
| Galaxy Z Fold8 Ultra | inner near-square (~1.11:1), taller cover | verify per task | verify per task | successor shape of Fold7 | — |
Rules: never trust a device row without a date; web-check the exact model before building frames; name frames with the device segment
(`.fold-cover`, `.fold-inner`, `.duo`) only when the Manager chose it (`rename-screens`).
