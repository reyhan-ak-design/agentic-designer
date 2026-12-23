# Benchmark — insurance & health cover (mobile) · 10 apps
Insurers on Mobbin: **Alan · Lemonade · State Farm**. Embedded insurance (the common model in Indonesia — insurance inside a bank or
super app): **N26 · Monzo · Lloyds · Airbnb · Grab**. Health plans: **Ro · Deliveroo Plus (membership/benefits pattern)**.
Not on Mobbin: Oscar, GEICO, Progressive, Root (use web/App Store).

## Per app — what makes it good
| App | Signature moves (observed) |
|---|---|
| **Alan** (best in class) | Care companion: avatar + search, **3 big action cards** (icon top-left, 2-line label), member card as an object, text tabs (Care events · Documents · Transfers), empty states with one link; a consistent mascot (bear) for the health side; member details as label-over-value rows with Copy. |
| **Lemonade** | Line-art illustration header per policy type, policy row with an **"● Active" dot**, "FILE A CLAIM" as a text action; **claim = chat** ("Sorry to hear that. What happened?") with full-width option rows; Pledge of Honor + signature step; floating policy-type switcher. |
| **State Farm** | Utility-first: greeting, alert card (soft tint), **Upcoming bills card** (amount, due date, last paid row, View history), claims tab = "What to know" carousel + one red primary "File a new claim" + help rows; "Before I file" sheet with checklist and segmented Auto / Home. |
| **N26** | Embedded insurance as a benefit of the card: photo hero, "What's covered" rows with line icons, one primary "Make a claim"; claim steps as a **numbered vertical timeline** (documents → send → response within 1 week) + assistance row with phone. |
| **Monzo** | Quote flow: question title, choice cards (illustration + title + one-line meaning + radio), primary "Get a quote", "Help me choose" in the header. |
| **Lloyds** | Insurance as a tab of the bank (Insure pill), "can't see your policy?" card, 2×2 tiles with icon + question + bold answer label. |
| **Airbnb** | **Embedded add-on in checkout:** "Add travel insurance?" two radio options, price in the option title, 3 covered reasons with checks, provider named, "What's covered" link, a small social-proof chip. |
| **Grab** | Super-app catalogue: product cards with offer + cashback numbers and illustrations, Explore / My Plans tabs (useful IA, heavy visuals — don't copy the density). |
| **Ro** | Membership management: status, length, billing as label/value rows; a plain explanation box for charges. |
| **Deliveroo Plus** | Benefits list with check icons + one-line conditions — the pattern for "what your plan includes". |

## Patterns to reuse (with when)
1. **Home = what can I do now** (Alan action cards, State Farm bills + alerts) — not a coverage total.
2. **Status on the object** (Lemonade "● Active", State Farm due dates).
3. **Claims:** one primary CTA + "what to know" help, then a conversational or stepped flow (Lemonade chat, State Farm wizard, N26 timeline).
4. **Coverage = checklist rows** with plain conditions (Airbnb, N26, Deliveroo).
5. **Embedded offers:** two clear radio choices with the price in the label and the provider named (Airbnb).
6. **One illustration system** (Alan mascot, Lemonade line art) — never mixed icon styles.

## Avoid
Coverage-total hero numbers, pastel icon squares on every row, stacked partner promo cards (Grab-level density), legal walls without structure.

## Links
Alan https://mobbin.com/screens/fe47ee98-cd4d-43a4-95da-4fbab8db8c7d · https://mobbin.com/screens/f54e8a5f-4d8c-4ec8-bedf-f1f9dec66f43 · https://mobbin.com/screens/f4513145-c411-4ce5-8733-b606d04463e5
Lemonade claim flow https://mobbin.com/flows/5cc9343b-62a9-411b-9742-36ebe3952238 · State Farm claim https://mobbin.com/flows/b587dc87-bfad-4640-9f80-2be68d9acedc · https://mobbin.com/flows/57f1b91b-b0c0-4862-85f5-003d01bcd791 · https://mobbin.com/flows/345cc247-b0d0-4e4a-92ed-5bf5da96a2c0
N26 claim https://mobbin.com/flows/3d4c0fe1-cec8-44dd-b64d-722aef50f56f · Monzo quote https://mobbin.com/screens/4666e98f-3245-4b28-a772-4e09e2020213 · Lloyds https://mobbin.com/screens/920c756b-1adf-46e4-9964-6a82c47ce915
Airbnb travel insurance https://mobbin.com/screens/cdd42d12-d262-4ac9-89ce-a16272839fcc · Grab https://mobbin.com/screens/5fcc8fff-0f30-46ca-80f5-70fb971dafbb · Ro https://mobbin.com/screens/14c42d4e-6d71-4dd0-ba2a-fa3d7e425585 · Deliveroo https://mobbin.com/screens/7382ab17-24a1-447f-93d5-724053fae2cc
