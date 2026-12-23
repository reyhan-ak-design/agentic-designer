# Pattern — back-office data table with search, filters, bulk actions (web)
**Users expect:** find a record fast, narrow by status/date/owner, act on several rows at once, never lose their place.
**Best examples do:**
- Page title + one primary action top-right; tabs or segmented filters for the main statuses with counts ("Not checked-in 3").
- Search field first in the toolbar, filter chips/dropdowns next to it ("Status: All statuses"); active filters visible as chips.
- Sortable headers marked with an arrow; status as colored badges; trailing "…" menu per row; checkbox column for bulk.
- Bulk mode: a sticky bar at the bottom or a toolbar swap showing "2 selected" + the bulk actions.
- Export and secondary actions as quiet buttons; feedback via toast ("We'll email you when the report is ready").
**Common mistakes:** filters hidden in a drawer with no visible state · numbers left-aligned · vertical borders everywhere ·
bulk actions without a count · empty results with no "clear filters".
**Our rule:** text left, numbers right with tabular figures, no vertical borders, sticky header, 6–8 default columns, status
badges from DS semantic tokens, empty-after-filter state with "Hapus filter".
**References:** https://mobbin.com/screens/3252dfd0-d13f-408b-b08e-4dae796539f9 · https://mobbin.com/screens/6c4c07bd-3086-4562-81e0-d03089799079 ·
https://mobbin.com/screens/85857182-8f04-4314-b06e-29df202cf84a · https://mobbin.com/screens/a12748ab-e2c1-407b-8625-8b1ba6f1db0b ·
https://mobbin.com/screens/7c5875cc-c53f-4721-9ea5-5380c32044fa
