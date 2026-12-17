# Changelog

## 0.59.1 - 2026-12-16

- Leave the blank Lot Sheet date box empty for handwriting. Keep the date picker on the working sheet.
- Keep a separate page per print job in the serverless browser's default context.

## 0.59.0 - 2026-12-16

- Match the Northwest workbook forms and roster order. Fuel and DEF have 117 buses. Monthly Cleaning and Custom include the ten hybrids for 127. Add 6732 to the fleet and keep the Custom heading undated.
- Use native print layouts with Letter paper, Legal for Turnover, aligned roster grids, separate service pages and a second lot page only when needed. Preserve extra work-order pages for longer entries.
- Let the PDF renderer authenticate to its own protected Vercel deployment. Keep the previous Lotsheet notice separate and retain manual deployment control.

## 0.58.3 - 2026-12-16

- Document the protected SheetCrate deployment's connection to the original database, including the shared sheets and saved Northwest parts catalog. Keep temporary storage limited to previews and the former Lotsheet address on its unavailable notice.

## 0.58.2 - 2026-12-16

- Archive the original SheetCrate icon, wordmark, combined logo and [four-color palette](brand/sheetcrate/README.md) for future design work. The current app and printed sheets keep their existing appearance.

## 0.58.1 - 2026-11-19

- Replace the deployed application with a standalone, static unavailable notice that directs visitors to their system administrator or site owner for support.
- Route all page and API paths to the notice with an unavailable status, no caching, no scripts, and no external connections. Deploy only the notice directory; retain application source and data for restoration.
- Disable automatic Git deployments. Keep the original Vercel project paused and deny all its traffic with a project firewall rule, including historical deployment URLs; serve the notice from a separate project without application credentials.

## 0.58.0 - 2026-11-14

- Save the complete available Northwest parts catalog in a dedicated database table, independent of Oracle token expiry. Preserve manufacturer/trade numbers, Oracle item IDs, descriptions and stockroom/locator references without storing on-hand balances.
- Add a saved catalog browser with number/name/description/reference searches, location selection and filtering, ascending/descending sorting, pagination, and links to live charge history. Failed refreshes retain the previous complete catalog.
- Capture credential-free Oracle response fixtures and field contracts for work orders, operations, materials, resources, labor instances, assets, meters and inventory. Add a read-only local fixture explorer for development without Oracle.
- Verify saved-catalog reads with expired credentials, atomic snapshot replacement, nested manufacturer-number pagination, offline browser persistence, and phone/dark/long-content states.

## 0.57.5 - 2026-11-14

- Replace the Parts bus dropdown with a typed bus-number filter. Accept buses absent from the results and show a specific no-history message after a complete read; blank shows all buses.
- Show all named mechanics from posted labor on each material transaction's exact work order and operation, separately from the person who recorded the part charge.
- Read labor in bounded, paginated Northwest batches, deduplicate names, flag unnamed labor and unavailable lookups, and preserve part history if only the labor lookup fails.
- Verify multiple mechanics, unrelated operations, bus no-matches, missing names, authentication and partial lookup failures, and the phone flow.

## 0.57.4 - 2026-11-14

- Add explicitly enabled site-wide Oracle test sharing so fresh phones and other devices can use valid saved access without an Oracle login or bookmark on each device.
- Keep tokens encrypted on the server, enforce their actual expiry, retain fallback to another valid connection, and keep Parts pagination bound to one connection. Disabling the test-sharing setting restores the browser-permit requirement.
- Explain shared access on the Fusion page and show Disconnect only to browsers that contributed access. Do not treat another device's shared connection as completion of a new bookmark handoff.
- Verify a fresh phone can read work orders, index Northwest parts, and read part charge history without Oracle cookies.

## 0.57.3 - 2026-11-14

- Show a live hours/minutes/seconds countdown and exact expiration time on the Fusion and Parts pages, using the saved connection's expiry.
- Calibrate against server response time, recompute each tick and on returning to the tab, warn in the last 15 minutes, and stop at zero with reconnect instructions.
- Keep the Parts countdown tied to the current validated expiry when restoring a cached inventory. Avoid screen-reader announcements every second and isolate timer updates from large parts lists.

## 0.57.2 - 2026-11-14

- Fix the live Parts catalog 400 caused by Oracle requiring a search term. Use the existing Northwest inventory report for complete reported part names/numbers and stock; resolve exact Oracle item IDs when reading charge history.
- Validate Northwest access with the working stockroom endpoint and correct compound query syntax. Preserve unknown report units/status and join report parts to their assigned locations.
- Recover already-saved access during a stalled bookmark handoff. Keep a 45-second deadline active while saving and ignore late responses after timeout.
- Add regression coverage for Oracle's actual catalog restriction, report fallback, exact history lookup and stalled handoffs.

## 0.57.1 - 2026-11-13

- Save verified temporary Oracle tokens encrypted on the server for private read-only testing. Migrate existing browser access automatically; allow authorized test sessions to reuse valid saved credentials while keeping anonymous visitors out.
- Verify saved connections against Oracle, discard rejected tokens, preserve expiration, and remove contributed access on Disconnect. Keep tokens out of browser storage, API responses and logs.
- Distinguish Parts catalog/query/permission/storage errors from network failures and add restricted diagnostic reads. Pin each index scan to one credential so shared access cannot mix accounts mid-scan.
- Cover encryption, browser isolation, shared fallback, migration, expiry, disconnect and the full connection/Parts browser flow.

## 0.57.0 - 2026-11-13

- Add Northwest Parts under Reference: search by part number or partial description, inspect stock and assigned locations, and filter actual material charges and returns by bus.
- Index every available Northwest catalog, location, stockroom and on-hand page, with a bounded Buyers Inventory report fallback. Show source, freshness and completeness; keep missing balances unknown and unconfirmed units separate.
- Reuse each browser's temporary Oracle connection and cache completed business-data indexes locally. Keep all Fusion operations read-only, enforce Northwest on the server, clear results on expiry, and prevent mixing responses across connections.
- Add pagination, organization isolation, report parsing, connection lifecycle, accessible interface and full-flow coverage.

## 0.56.1 - 2026-11-13

- Save temporary Oracle access from the connection favorite in a private, expiring browser cookie. Fusion can be closed after Access saved appears; Lotsheet restores access across pages, refreshes, and reopened tabs.
- Read work orders and assets through bounded server-side GET requests. Keep the bearer out of page storage and API response bodies, enforce each browser's own session, and require reauthentication when access expires or Oracle rejects it.
- Add Disconnect cleanup and full-flow tests covering closed Fusion tabs, browser isolation, reauthentication, and expiration.

## 0.56.0 - 2026-11-13

- Add an Oracle Fusion connection page with a saved browser favorite: sign in to Fusion, click Connect Lotsheet, and read work orders or assets without opening Developer Tools.
- Keep Oracle credentials in the Fusion tab. Renew access on demand, limit the connection to selected read-only records, and show sign-in or reconnection instructions when the session ends.
- Add exact-number searches and bounded paging. Results stay in the receiving tab and are not written to Fusion or the shared sheet database.

## 0.55.3 - 2026-11-10

- Change Custom Sheet columns to OK and N / R. Keep their boxes blank for handwriting, with only the heading and date editable on screen, and hide all bus flags on this sheet.
- Widen the centered heading and reduce the date size. Fit heading text to one fixed-height line so longer titles never push down the bus grid; blank printing still leaves the heading empty.

## 0.55.2 - 2026-11-10

- Center the Custom Sheet heading across the page and move its date to the upper right in the preview and PDF. Keep the blank heading line and fuel-sized bus grid.

## 0.55.1 - 2026-11-10

- Reopen the site without the typing-game password lock. Keep the entire gate available behind `SITE_GATE_ENABLED=on` for later use.
- Disable site-session expiry and hide the site Log out controls while the gate is off. Admin Tools still uses its separate password and logout.

## 0.55.0 - 2026-11-10

- Add Custom Sheet under Other Sheets: a copy of the fuel form with an editable heading, its own saved entries and history, and a blank print that leaves the heading and entries empty for handwriting.
- Rebuild Monthly Bus Cleaning from the same fuel-form copy, matching its grid, page size, spacing and lane-bus order while retaining the cleaning month, DATE/SERV fields and existing saved entries.
- Leave the original Fuel Sheet, its storage, and its print styling unchanged.

## 0.54.2 - 2026-10-14

- Limit the PM Mileage In shop / Follow up section to each PM that is overdue or due within 500 miles. Later inspections, transmission, hub fluid, and differential fluid work stay in Upcoming work, even when the bus is in the shop.
- Apply the same grouping to the printed PM report while preserving its existing 1,000-mile print limit, bus status, and independent maintenance schedules.

## 0.54.1 - 2026-10-07

- The committed master schedule now applies during the first PM Mileage
  load (or site session check) after a deploy instead of from the server
  start hook, where a serverless instance could be frozen before it
  finished. An abandoned run is retried after two minutes.

## 0.54.0 - 2026-10-07

- Trans PM, front hub fluid and differential fluid are three separate PMs
  now, each with its own due mark, last-done mark and date. The PM Mileage
  table shows a row per fluid PM that has a mark on file (labelled Trans PM,
  Hub fluid, Diff fluid), each can be completed or edited on its own, and
  the printed sheet, the Completed tab and the audit log name the kind.
  The 75,000-mile interval is shared.
- The tracker workbook download writes one T,H,D row per fluid PM with a
  mark, and importing the master reads the TRANS, HUB and DIFFERENTIAL rows
  into their own marks. Auto-completions are recorded per kind.
- The shop's master tracker (as of October 7, 2026) is committed as a
  snapshot and applied to the site once, on the first server start after
  this deploy: every bus's next inspection type and due mark and its trans,
  hub and diff marks are set from the sheet, odometers stay as they are,
  and replaced PMs show on the Completed tab as auto-completed by master
  upload. The result is kept in the database so the snapshot never applies
  twice; the audit log records the run.

## 0.53.0 - 2026-10-07

- Completing a PM is a confirmation now. The dialog shows the date, the
  time, which mark the PM is recorded at, where the next one lands and how
  far away it is, and that the odometer stays as it is until the next Force
  Update. No odometer or Foreman / SR to type; Confirm or Cancel.
- The Completed tab's Foreman / SR column is now "Completed by": either
  "Auto-completed by master upload" or "Completed manually" (older entries
  keep the name that was typed).
- Importing the master tracker records a completion when it moves a due mark
  forward: the inspection or trans PM it replaced appears on the Completed
  tab as auto-completed by master upload, undoable like any other. The
  review and the saved message count the next inspections, trans PMs and
  auto-completions.

## 0.52.0 - 2026-10-07

- Import PDF also takes the shop's "PNW DAILY P.M. TRACKER" workbook
  (.xlsx). The review lists each bus's next inspection and trans PM from the
  sheet, and applying sets only that schedule: odometers, their dates and
  the mileage history stay as they are on the site. Only the live tracker
  sheets are read (the ones with a miles formula); pasted reports in the
  workbook are skipped. The review also names active buses the tracker
  leaves out.

## 0.51.0 - 2026-10-07

- PM Mileage: **Copy odometers** replaces the Download tracker button. Paste
  the tracker's Bus # column into the dialog and copy the odometers back in
  the same order, one line per bus, then paste them over the Current
  Odometer column. Buses with no reading come back blank so the rows line
  up. The dialog also copies every bus and odometer as two columns for a
  lookup tab, and still links to the fresh workbook download.

## 0.50.0 - 2026-10-07

- PM Mileage has a Download tracker button. It saves the shop's master
  "PNW DAILY P.M. TRACKER" workbook built from the current data: every bus
  with its odometer, inspection due mark and type, a live miles-until
  formula and the Workorder column, soonest first, plus the "T,H,D P.M."
  sheet for the transmission, hub and differential schedule. Mileages show
  tenths. Anyone on the site can download it.
- Due marks ("at 103,000.0") and miles left ("2,979.6", "25.0") show one
  decimal everywhere, the same as the odometer.

## 0.49.2 - 2026-10-07

- A current odometer always shows its tenth, including .0 (100,020.0), on
  PM Mileage, its printed sheet, the Import PDF review and the work order's
  vehicle autofill, so a whole-number reading is not mistaken for one that
  lost its decimal. Due marks and miles left are unchanged.

## 0.49.1 - 2026-10-07

- Force Update and Import PDF now restore the tenth on readings that were
  saved as whole numbers. A reading less than a mile below the one on file
  (425,482 saved, 425,481.5 printed) is the same reading, so it is applied
  instead of being skipped as "Below saved mileage"; a reading a full mile
  or more lower is still refused.

## 0.49.0 - 2026-10-07

- Odometers keep their tenth of a mile. Fleetwatch prints readings such as
  425,481.5, and the reports (Vehicle List, monthly miles, service status),
  Import PDF, Force Update, manual edits and Complete now store and show that
  tenth instead of rounding it. Miles left to the next inspection or trans PM
  inherits the tenth (for example 2,979.6). PM due marks stay whole miles.
  The odometer columns widen from INTEGER to DOUBLE PRECISION on the first
  start after deploy; existing values are unchanged.

## 0.48.1 - 2026-10-07

- Force Update no longer needs Admin Tools. Anyone signed into the site can
  refresh mileage from Fleetwatch's Vehicle List Report; the request still
  has to come from the site itself. A test pins Force Update to that one
  dateless report URL.

## 0.48.0 - 2026-10-07

- PM Mileage has a Force Update button next to Import PDF (Admin Tools). It
  fetches Fleetwatch's Vehicle List Report, which has no date window and is
  always current, and applies the odometers with the same guards and history
  as the scheduled update: lower readings, jumps over 50,000 miles and buses
  edited meanwhile are skipped and listed. The result shows under the header.
- The report's Last Service column dates each reading and refreshes the
  "Last serviced / last odometer reading time" column, so Force Update
  replaces both of the old automatic reports.
- Import PDF also accepts the Vehicle List Report. Its vehicle and odometer
  columns are located from the report's own header, and a report without
  them is refused rather than guessed.

## 0.47.0 - 2026-10-03

- Automatic Fleetwatch mileage updates are switched off. PM Mileage no longer
  shows Update mileage now or the check status, the half-hourly GitHub
  schedule is paused, and the update endpoint answers "turned off" without
  touching Fleetwatch. Import PDF is the main action again and is shown even
  while Admin Tools is locked (it asks to unlock). Everything stays in place:
  set FLEETWATCH_AUTO_SYNC=on and restore the workflow schedule to bring it
  back (docs/fleetwatch-mileage.md).

## 0.46.4 - 2026-10-02

- The typing test shows a "sponsored" popup a moment after load, once per
  browser session. It closes with the x, No thanks, Escape, or its own
  button, and puts the cursor back in the typing box.

## 0.46.3 - 2026-10-02

- The browser tab and home-screen icon is no longer the Pace logo, which gave
  the site away next to the typing test. Both the typing test and the
  unlocked site now use the same neutral character icon.

## 0.46.2 - 2026-10-01

- The typing test in front of the site behaves like a real one: the box
  turns red the moment the typed text leaves the passage and wrong letters
  are highlighted, a progress bar fills, Short / Medium / Long texts come
  from a much larger pool and never repeat a recently shown text across
  reloads, Tab gives a new text, and recent results stay in the browser.

## 0.46.1 - 2026-10-01

- Added Log out under the sidebar and in the phone Pages menu. It ends the
  site session (and the admin session with it), locks other open tabs, and
  returns to the typing test.
- A site session now ends 30 minutes after unlock. The cookie carries its
  signed issue time, so the limit holds server-side; the open page reloads
  into the typing test at that moment and re-checks when a phone wakes up.

## 0.46.0 - 2026-10-01

- The whole site now sits behind a decoy: browsers without the unlock cookie
  see a plain typing-speed test on every page, and every API path and file
  answers 404. Typing the passphrase into the test box and pressing Enter
  unlocks the real site in place for a year on that browser. See
  docs/site-gate.md. Set SITE_GATE_PASSPHRASE to change the passphrase, which
  also signs every browser out.
- The automatic Fleetwatch update, the PDF renderer, and the admin unlock keep
  working behind the gate.
- Phone paper previews no longer slip under the bottom navigation when the
  "Saving… / Saved" status (or anything else above the sheet) appears after
  the page has loaded; the viewer re-measures when its surroundings change.

## 0.45.10 - 2026-10-01

- Work Order: operation and part descriptions wrap and grow with their text
  in the on-screen preview instead of being cut off at the cell edge, matching
  the printed layout.
- Work Order: typing a vehicle number fills the vehicle description (year,
  make and model from the fleet list, with the length) and the odometer
  reading (the latest on PM Mileage). A different bus replaces both; the same
  bus only fills blanks, so values typed by hand are left alone.
- Work Order: the Object Code box suggests codes as you type either the
  code or words from its description; picking one fills the code and the
  line's description. A description you typed yourself stays, and the
  filled one can be edited into something more detailed.

## 0.45.9 - 2026-10-01

- Remove the extra Work Order / Vehicle / Employee labels above the operation and parts tables.
- Restore the original work order font sizes, column widths, row heights, and spacing. Content continues onto additional pages at full size instead of compressing the form to fit.

## 0.45.8 - 2026-10-01

- Prevent Work Order PDFs from cutting off operations or parts: wrap field values, fit the seven-operation form on Letter paper, and continue longer orders onto additional pages.
- Reserve footer space with accurate page counts and repeat work order / employee identification on continuation tables.
- Use regular body text and thin print borders. Keep native printing and Print PDF on the same paper layout, while preserving editing focus and blank-form behavior.

## 0.45.7 - 2026-10-01

- Shorten the PM Bus status label to Hold; continue showing it only for Holds with the Inspection reason.

## 0.45.6 - 2026-10-01

- Remove the PM flag chips. Show shared Split and Inspection Hold values only in the existing Bus status control, including when they were set from the lot sheet.
- Keep the Inspection hold reason, mileage ordering, and Shop / Follow up grouping.

## 0.45.5 - 2026-10-01

- Show shared Split flags and Holds whose reason is Inspection on both inspection and Trans PM rows, without changing mileage order or the printed report.
- Add Inspection to the hold-reason choices. Selecting Hold from PM Mileage saves that reason, while unrelated Holds remain on the lot sheet.

## 0.45.4 - 2026-10-01

- Add an admin-protected correction endpoint for the Foreman / SR name on saved PM completions, with an audit trail and protection against overwriting another name edit.
- Preserve original completion dates, mileages, schedules, and undo state when correcting a name.

## 0.45.3 - 2026-10-01

- Enable undo for older site PM completions, including 6402 and 6510, by returning their saved inspection and due mileage to upcoming work without inventing prior completion history.
- Keep current mileage, service readings, the other PM schedule, notes, status, and flags intact; continue blocking undo when newer work or schedule edits would be overwritten.

## 0.45.2 - 2026-10-01

- Add Foreman / SR to the PM completion dialog and save the entered name with each inspection or Trans PM.
- Show the recorded name in the Completed list and Info history, including undone completions.

## 0.45.1 - 2026-10-01

- Show last completed PMs only from inspections completed through the site, excluding imported and manually entered schedule history.
- Display completion date and time, and show the PM due mileage as Recorded mileage without a Scheduled mark label.

## 0.45.0 — 2026-10-01

- Let crews complete scheduled inspections and Trans PMs without Admin Tools, with the current date/time and a required odometer reading.
- Move PM actions after notes and add a Completed view showing every active PM bus, newest completion first.
- Add completion details and undo with saved prior schedules, exact completion times, and separate actual odometer readings. Undo preserves mileage, other PMs, notes, and status, and safely restores cleared inspection flags.
- Protect completion and undo against retries, concurrent changes, and later schedule corrections.
- Limit PM printouts to overdue work and PMs due within 1,000 miles, with tighter vertical spacing, a smaller header, and centered grayscale columns.

## 0.44.4 - 2026-10-01

- Split Odometer and Last serviced into separate printable PM columns, removed
  the Status / Flags column, and centered all table cells horizontally and
  vertically. The In shop / Follow up and Upcoming work groups remain separate
  in both browser printing and PDF exports.

## 0.44.3 - 2026-10-01

- Fixed work-order fields losing focus after every keystroke. Typing and
  autosaving now preserve the existing employee forms and input cursors.
- Moved Print blank and Clear onto the work-order toolbar. Clear still asks
  for confirmation, and blank printing preserves the current form's layout.

## 0.44.2 - 2026-10-01

- Transmission PMs without a recorded due mileage no longer appear as upcoming
  work or inflate PM counts, including shop rows and printed sheets. Admins can
  add a missing transmission schedule from the inspection row's Actions menu.

## 0.44.1 - 2026-09-30

- Excluded 9690 (JUDI, the tow truck) from regular inspection and Trans PM
  queues, counts, printed sheets, and mileage imports. Its fleet entry remains
  available for other operations.

## 0.44.0 - 2026-09-30

- The automatic and manual Fleetwatch update now also reads the Vehicle Service
  Status Report. PM Mileage and its printed sheet show "Last serviced / last
  odometer reading time" with the exact date, time, and seconds in Chicago time.
- Repeated service rows use the latest transaction; buses not serviced in the
  current window retain their older last-service date. The timestamp is accepted
  only when its transaction odometer agrees with the mileage report and saved
  reading. Older timestamps cannot overwrite newer ones, and unchanged mileage
  can receive a service time without adding duplicate mileage history.
- Service times stay separate from PM completion dates and notes. If the service
  report is unavailable, mileage still refreshes and a visible message explains
  that the previous service times were kept.

## 0.43.0 - 2026-09-30

- PM Mileage now downloads Fleetwatch's division 0043 odometer PDF for the
  previous 24 hours ending at the current Chicago time. A server update is
  scheduled every 30 minutes through GitHub Actions, with an Update mileage now
  button available to the crew and a visible last successful check and result.
- Automatic imports validate the report and preserve both PM schedules, service
  history, statuses, PM notes, and flag notes. Equal readings do not create
  duplicate history; lower mileage, large jumps, inactive buses, and edits made
  during the download are skipped and listed for review. A shared database lease
  prevents overlapping updates and all mileage writes commit together.
- Open PM sheets refresh the stored results while idle. Failed updates keep the
  prior mileage and show a retry message. The manual PDF import remains available.

## 0.42.1 - 2026-09-30

- Every Trans PM row now automatically includes "Change front hub fluid" and
  "Change differential fluid" in its note, on screen and in both PDF and browser
  printing. These instructions stay separate from editable PM notes and shared
  flag notes, and do not appear on the regular inspection row.

## 0.42.0 - 2026-09-30

- Added Print PDF to PM Mileage, using the current search and PM filter. Both
  PDF export and browser printing use a Letter-size black-and-white sheet with
  written urgency labels, clear borders, repeated table headings, and notes
  that can continue across pages. PDF caching includes PM records, settings,
  bus flags, fleet data, and the selected view.
- Shop and Follow up buses now appear in a separate section above the normal
  PM queue on screen and on paper. Hold and Split remain in their original
  mileage order. Inspections and transmission PMs still have separate rows.
- Selecting Hold or Split also adds the corresponding shared bus flag. Status
  and flag changes commit together without overwriting other flags or their
  notes and details. Shared flags remain until explicitly cleared.

## 0.41.0 - 2026-09-30

- Added Log out of admin to Admin Tools, PM Mileage, the desktop sidebar,
  and the phone Pages menu. It clears the admin session, locks editing in
  other open tabs, and reports a failed logout so it can be retried.
- PM Mileage now lists inspections and transmission PMs together under
  Next PM, with a separate row and miles-left figure for each. A bus can
  appear twice, and each row sorts and filters by its own due mileage.
  Transmission PMs keep their own mileage instead of moving to an inspection
  mark; completing one kind of PM leaves the other schedule and flag alone.
- Admins can use Actions → Edit next inspection to set the inspection type
  and due mileage directly, even with no last inspection on record. The
  transmission row also supports editing its next due mileage. Corrections
  appear in the Audit Log, and completing a PM advances from its due mark.
- Anyone can change Bus status (Shop, Follow up, Hold, or Split). It is shared
  by both rows for the bus; mileage, schedules, notes, imports, and completing
  work still require Admin Tools. Concurrent status and mileage edits preserve
  each other's fields.
- PM report imports retain both schedules and their exact due mileages,
  including when the two report lines carry different odometer readings.
  Daily odometer-only imports leave the inspection schedules in place.

## 0.40.1 - 2026-10-01

- Import PDF: the browser now reads the PDF's text layer itself and sends
  only that to the server, so big scans (the 16-page PM status report is
  7.7 MB) no longer hit the hosting request-size limit ("HTTP 413"). A PDF
  the browser can't read is still uploaded whole when it is under 4 MB.

## 0.40.0 - 2026-10-01

- PM Mileage: the Last inspection column is gone from the list. The record
  stays on the site (it is what the next inspection is computed from) and
  admins can correct it from each row's menu, "Edit last inspection…".
- PM Mileage: a trans PM comes due at an inspection mark — the first one at
  or after last + 75,000 — so it can never be due, or overdue, ahead of the
  next inspection. Completing a trans PM records it at that mark.

## 0.39.0 - 2026-10-01

- PM Mileage: completing an inspection records it at the mileage it was
  due, not the odometer when it happened, so the next one lands 3,000 miles
  after that mark (due 428,422 → next at 431,422) the way the fleet system
  schedules it. The odometer entered only moves the bus's current mileage
  forward. Trans PMs are recorded at their due mark the same way. The list
  re-sorts as soon as the record changes.
- PM Mileage: a Status box on every row — Shop, Follow up, Hold, or Split —
  saved per bus and shown in the audit log.
- Import PDF: every reading is selected by default, warnings and starred
  (not serviced) rows included; the sheets come in daily, so a reading
  that looks off is corrected by the next one.
- PM Mileage is admin-locked: the list reads as plain text until Admin
  Tools are unlocked, and the server refuses edits, completions, and
  imports without the admin session (401).

## 0.38.0 - 2026-10-01

- PM Mileage: "Import PDF" also reads the Vehicles Monthly Miles to Date
  Report (with last odometer) — the sheet the garage pulls for odometers.
  Every vehicle line's number (leading zeros dropped), odometer, MPG and
  miles run are read from the PDF text; a starred vehicle (not serviced in
  the period) still imports its last reading, with a note saying so. The
  period's end date becomes the reading date. The import tries the PM
  status layout first, then this one, then (only with a key) the AI reader.

## 0.37.0 - 2026-10-01

- PM Mileage: "Import PDF" reads the garage's Total Fleet PM Status Report
  directly from the PDF's text layer — no AI and no API cost. Each line's
  bus, miles since / until, PM activity, current mileage and due-at mileage
  are reconstructed from the scanned page (rotated pages included) and
  cross-checked arithmetically so OCR noise is dropped rather than
  imported. Per bus it fills current mileage, the next inspection and its
  due mileage (so the last inspection follows from the cycle), and the
  next transmission PM. The report date becomes the reading date.
- The AI reader is now only a fallback for picture-only scans with no text
  layer, and only when `ANTHROPIC_API_KEY` is set; otherwise the import
  explains what to do instead.
- Review list shows each bus's next inspection / trans PM alongside the
  mileage change, and how the file was read.
- Adds `pdfjs-dist` (server only).

## 0.36.0 - 2026-10-01

- PM Mileage: intervals follow the inspection cycle instead of one editable
  number. Each bus records the last inspection it had (A-3 … C-24, with the
  mileage and date), and the next inspection and its due mileage are worked
  out from that: B-12 → A-15 at 3,000 miles on, C-24 wraps back to A-3.
  Transmission PMs run on their own fixed 75,000-mile interval off the same
  odometer. Neither interval can be edited; the Interval button and
  per-bus interval column are gone.
- PM Mileage: "Complete" on each row marks an inspection or trans PM as done
  at a given odometer reading and date. The bus moves to its next inspection,
  its due mileage moves forward, and it drops to its new place in the list.
  Completing an inspection can also clear the bus's Inspection flag on the
  sheet. Each completion is kept in a history table and in the audit log.
- PM Mileage: the list shows current mileage, mileage at the last inspection,
  mileage for the next inspection, miles left (or over) for both the
  inspection and the trans PM, and a hint from the sheet's Inspection flag
  when a bus has no inspection on record yet.
- UI kit: `SelectField` supports `labelHidden` like the text fields.

## 0.35.3 - 2026-10-01

- Work Order: the Hours and Activity write-on lines sit near the bottom of
  their boxes instead of mid-cell, and Hours is a plain line (no decimal dot).
- Work Order parts: the Qty column is wider (10% of the table, was 6%), taken
  from Operation Number (16% → 12%).

## 0.35.2 - 2026-10-01

- Work Order "Print blank form" now mirrors the work order on screen: the same
  employee sheets with the same number of operation and part boxes on each,
  just emptied (it used to print a fixed five-and-five form). Unsaved edits are
  saved first so the blank matches what you see.
- Work Order side margins widen from 0.35in to 0.5in; top and bottom stay at
  0.3in. The on-screen sheet matches.

## 0.35.1 - 2026-09-30

- Work Order printing: margins are now 0.3in top/bottom and 0.35in on the
  sides (was about half an inch), the on-screen sheet uses the same margins so
  the preview matches the paper, and every sheet is locked to exactly one
  page. The blank form no longer spills its parts table and page footer onto a
  second page: operation lines are 52px, part lines 46px, and the header and
  "Completion information" gaps are tighter, so five operation and five part
  lines fit on one letter page.

## 0.35.0 - 2026-09-30

- New **PM Mileage** page (Operations → PM Mileage, also on Home): every active
  bus with its latest odometer reading, the mileage at its last PM inspection,
  the PM interval, the next-due mileage, and miles left. Overdue and due-soon
  buses sort to the top; the status tiles filter the list. Type in a cell to
  update it; every odometer change is kept in a reading history for reports.
- **Import PDF**: upload a mileage report and the readings it contains are
  read by AI, matched to the fleet list, and shown for review (unknown or
  retired buses are skipped, a reading lower than the one on file is flagged).
  Nothing changes until you press Apply. Needs Admin Tools and the
  `ANTHROPIC_API_KEY` environment variable on the server.
- The fleet-wide PM interval (default 6,000 miles) and the "due soon" window
  (500 miles) are editable from the page under Admin Tools; a bus can carry its
  own interval.
- Printable PM mileage reports will build on this list; the layouts come next.

## 0.34.0 - 2026-09-30

- Work Order: the Pace logo in the form header is smaller (about 120px wide
  instead of 210px), so the header takes less of the page.
- Work Order: "Print blank form" under the Print PDF menu prints an empty work
  order (no saved values, no auto-filled date) with five empty operation lines
  and five empty part lines per sheet.

## 0.33.4 - 2026-09-09

- Set up lane is back to how it worked before 0.27.0: the Review step lists
  tonight's Inspections, Retorques, and Bring to Cards as you built them, with
  no Adding / Changing / Dropping / Keeping comparison against the live lane,
  and the "Start from tonight's lane" carry-over is gone. What you type is the
  lane. Pasting several bus numbers at once still works.

## 0.33.3 - 2026-09-09

- Edit flags on phones: the Service / Maintenance / Safety row no longer
  collapses to a sliver when the bus list below it is long (seen with 16
  buses under Custom notes). The row keeps its height and scrolls sideways.

## 0.33.2 - 2026-09-09

- Removed the "fill every row" servicer-initials bar from the Fuel, DEF, and
  Farebox sheets (and Farebox's "Mark all Y" that lived on it). Servicers sign
  their own rows; the bar was a miss.

## 0.33.1 - 2026-09-09

- Set up lane opens blank again. It replaces the paper lane sheets, so what
  you type is tonight's lane, nothing is carried over unless you ask. On a
  blank step, a small note offers "Start from tonight's lane" for the nights
  that really are last night's again; "Start from scratch" undoes it. The
  multi-number paste, the Adding / Changing / Dropping review, and the
  in-footer confirm from 0.27.0 stay.

## 0.33.0 - 2026-09-09

- The Admin Tools password is now checked by the server, not the browser.
  Unlocking gives this device a 12-hour session; saving the fleet list, flag
  setup, or bus types requires it (anything else is rejected with "Unlock Admin
  Tools first"). The password comes from the `ADMIN_PASSWORD` environment
  variable and falls back to the current password when that isn't set, so
  nothing changes for the crew until you choose to set one. If a session
  expires mid-edit, the page locks again and says so instead of failing
  silently.

## 0.32.0 - 2026-09-09

Behind-the-scenes: faster, quieter, better tested.

- Building a PDF in the background no longer wakes every device to refetch
  everything; live updates now refresh only the shared data (sheet, flags,
  fleet, staffing), not every query on the page.
- Cached PDFs for every sheet except the Lot Sheet (which prints the clock)
  now stay valid all day instead of expiring every minute, so Print PDF is
  instant far more often and the server renders far less.
- The Turnover and Shop pages reload their lists the moment the shared sheet
  changes (via the live update) and poll only every 5 seconds as a fallback,
  instead of re-downloading the whole sheet every 1.5 seconds.
- Fleet list saves are now recorded in the Audit Log (buses added/removed).
- Tests added for the Lot Sheet conflict merge and the PDF cache key; a few
  unused code paths removed.

## 0.31.0 - 2026-09-09

Turnover entry without the dialogs, plus navigation and naming cleanups.

- Turnover Sheet: type a bus number straight into any lane or lot line (North
  Lot, East Lot, Fence, R/C, Apron, North/South Lane). A filled line is
  replaced, an empty line adds to the end, clearing a line removes the bus, and
  the bus leaves any other list it was in. The header pencil still opens the
  full editor for reordering. When a bay note is turned into a flag, a small
  confirmation ("Added Needs cleaning", "Added inspection A-3", "Saved as a
  note") appears on the row; if it doesn't save, the text stays and says so.
- Turnover Sheet chips are tappable: Usable / Out of Service open the readiness
  lists, "in the shop" opens the Shop page, and a red Missing chip appears when
  buses have no location.
- One navigation list: Fleet is in the desktop sidebar; the phone's More menu
  is built from the same routes; the standalone Fuel/DEF/Farebox/Meter/Errors
  pages highlight Service Sheets; one theme toggle everywhere.
- Desktop keyboard shortcuts: g then h/l/t/s/o/f/w jumps to Home, Lot,
  Turnover, Service, Shop, Fleet, Work Order; ? shows the list; / or Ctrl+K
  still focuses the fleet search.
- Fleet editor: Add bus (number → active, on Fuel/DEF) and a per-bus Remove
  with confirmation; Save fleet as before.
- Naming: the service tab is "Service Lane" (what the paper says); history is
  "Previous sheets" everywhere and its action is "Restore"; the inspection type
  picker links to the Object Codes reference.

## 0.30.0 - 2026-09-09

Less retyping, and sheets that tell you whether they saved.

- Fuel, DEF, and Farebox sheets get a "fill every row" bar: type the servicer
  initials once and fill every blank SERV cell; Farebox also has "Mark all Y"
  for the buses that still have no Y/N. Screen only — nothing changes on paper.
- Service Sheets keep one date across every tab (Fuel, DEF, Meter Readings,
  Flag Summary, Farebox): change it anywhere and the others follow.
- Lot, lane, and shop list editors accept several bus numbers at once — type
  or paste "6414 6392 6450" and each known, unplaced bus is added; the rest
  stay in the field with the reason (unknown, or already in Bay 2).
- Sheet toolbars show a quiet save state: "Saving…", "Saved" for a moment, or
  "Not saved — retrying" in red when the server rejected a write (Fuel, DEF,
  Farebox, Turnover, Meter Readings, Bus Errors, Interior/Hybrid/Monthly
  sheets). The flag editor now says when a flag change didn't save instead of
  dropping it silently.

## 0.29.0 - 2026-09-09

Home is now a command center for tonight, on desktop and phone.

- Every bus list on Home and the phone Tonight board (Usable, Out of service,
  In shop, Missing, Flagged, …) is actionable: tap a row for the Bus Card, or
  act on the whole group from the footer — Move all to a lot (North, East,
  Fence, Apron, Cards), Flag all with a quick flag, or Clear flags on all —
  with an inline confirm and a saving counter.
- A "Tonight's Lane" panel shows inspections, retorques, and bring-to-cards
  counts with a one-tap "Set up lane" that opens the Setup Lane wizard directly
  (`/service?tab=fuel&setup=1`). The phone board gets the same tile.
- The desktop header's primaries are now Open Lot Sheet, Fill Rows, Set up
  lane, and Turnover; the duplicated Daily Operations list is gone and every
  sheet and tool appears exactly once under Sheets & Tools (now including
  Turnover, Other Sheets, and Fleet).
- The phone board's own search box is gone (the top-bar magnifier covers every
  page); its quick actions are Service Sheets and Turnover.

## 0.28.0 - 2026-09-09

One Bus Card, reachable from anywhere.

- Typing a bus number — in the desktop header search, the new magnifier in the
  phone's top bar on every page, or the phone Fleet tab — opens the same card:
  where the bus sits, its status, its flags, and tonight's fuel/DEF/farebox
  ticks, with one-tap actions. Quick-flag chips (Hold, Retorque, Inspection,
  Out of service, Needs cleaning, …) toggle immediately with an Undo, Clear
  confirms inline, Move sends the bus to a lot, bay, or grid spot, and Edit
  flags opens the full editor already on that bus. A failed save reverts and
  says so instead of silently dropping the change.
- Home dashboard lists (Usable, Out of service, In shop, Missing, …) are now
  tappable: each row opens that bus's card, so "bus 6414 is missing" is fixed
  from the same screen.
- The phone Lot Sheet magnifier still jumps to the bus on the grid.

## 0.27.0 - 2026-09-09

Setup Lane starts from tonight's real lane instead of a blank slate.

- Each step opens pre-filled with the buses already carrying that flag, each
  marked "on lane now". Remove the ones that are done and add what's new —
  most nights that is a handful of taps instead of retyping every bus number.
  "Start from scratch" clears the carry-over when you want a clean rebuild.
- The bus field accepts several numbers at once: type or paste
  "6414 6392 6450" (spaces, commas, or one per line) and every known bus is
  added; anything unrecognized stays in the field with a message.
- Review now shows exactly what applying will do — Adding, Changing (old →
  new), Dropping, and Keeping as is — rather than just a count.
- The final confirmation moved into the footer, so the review list stays on
  screen while you decide.

## 0.26.2 - 2026-09-09

- Turnover Sheet rows are now all the same height. A bus with a long list of
  flags no longer stretches its row (Bay 3 in the field report): reason text
  and bay flags stay on one line, shrink a step or two when long, and clip
  rather than grow. Blank prints are unaffected by whatever is on the live
  sheet. New prints regenerate; the structural revision date moved forward.
- Lot Sheet: "Print blank sheet" in the Print PDF menu works on desktop again
  (it was a dead menu item).
- Turnover Sheet: typing a bus into a bay now removes it from any other bay or
  lane/lot list, matching the Shop page and Lot Sheet.
- The "in the shop" count on the Lot Sheet now matches the Shop page exactly
  (Apron + Bays + Cards).
- Setup Lane no longer auto-adds a bus while the typed number could still be
  the start of a longer bus number (e.g. 2553 vs 25538) — press Enter or Add.
- Fuel/DEF and Farebox sheets opened on their own no longer carry yesterday's
  date forward: a date from an earlier service day (days roll at 6 AM) resets
  to today. A date set from the Service Sheets "All" tab still wins.
- Other Sheets remembers its tab in the address (`/other?tab=hybrid-daily`).

## 0.26.1 - 2026-09-08

- Turnover Sheet titles (`MECH.`, `VEH #`, `NORTH LOT`, `EAST LOT`, `NORTH
  LANE`, `SOUTH LANE`, `EMPLOYEE CALLOFFS`, `BAY`, `SHOP`, `HOLDS / NOTES`, and
  the `FENCE` / `R/C` / `APRON` dividers) are now all bold with no underlines.
- Dropped `- REASON` from the `NORTH LOT` and `EAST LOT` headers.
- Added a small gap between the `DATE` line and the first grid header so the
  header band no longer crowds the lot titles. The structural revision date and
  the PDF cache version moved forward so new prints pick this up.

## 0.26.0 - 2026-09-08

- Simplified `Setup Lane` to three categories: Inspections, Retorques, and a
  combined `Holds & Cards` step. Enter a bus, mark it `Hold` or `Card`, then add
  the reason. A bus is one or the other, switching keeps the typed reason, and a
  bus left unmarked is called out on the review screen instead of being applied.
- Removed brake tests from the service lane. `Brake test` remains an ordinary
  maintenance flag in the bus editor, but it no longer has a Setup Lane step and
  no longer prints on the Service Lane summary or as a Fuel/DEF indicator.
- Cards buses now carry a reason the same way holds do, everywhere a hold reason
  already shows: the bus editor and By flag workspace, Lot Sheet cells, flag
  pills, the Turnover reason list, and the audit log.
- Renamed the Service Lane summary's first section to `BRING TO CARDS`. Every
  held or carded bus lists there as `HOLD (reason)` or `CARDS (reason)`, so the
  reader knows the bus goes to cards, which kind it is, and why.
- Saved reasons use a new `cards_reason` column that the app adds on connect;
  no manual production migration is needed. Fresh PDFs pick up the new layout.

## 0.25.3 - 2026-08-27

- Renamed the Turnover Sheet's `1ST HALF` column to `SHOP`.

## 0.25.2 - 2026-08-27

- Matched the Turnover Sheet preview and legal-size PDF with equal side and
  bottom margins while keeping the form anchored to the bottom of the page.
- Improved printed legibility with slightly larger text without changing the
  table's row heights, column widths, or overall grid geometry.
- Added breathing room between the date header and the grid and removed
  underlines from shaded section labels while preserving the source form's
  unshaded underlined labels.

## 0.25.1 - 2026-08-25

- Fixed `Print Blank Daily Log` so it keeps the complete current hybrid bus
  roster and clears the date instead of clearing the buses.

## 0.25.0 - 2026-08-24

- Added a Monthly Bus Cleaning sheet under Other Sheets with the current active
  bus roster, excluding non-bus fleet entries such as the tow truck.
- Added a month selector and live cleaning-date and servicer fields while
  preserving a four-column printable layout based on the existing service
  sheets.
- Added current-roster and blank print options. The roster print uses the
  selected month, while the blank form leaves a handwritten line in the title:
  `Bus Cleaning Month of __________`.

## 0.24.1 - 2026-08-24

- Stacked Lot Sheet model/type and wrap tags vertically in the cell corner so
  both labels remain readable without crowding the bus number.

## 0.24.0 - 2026-08-24

- Added a separate Hybrid Bus Daily Servicing Log under Other Sheets with a
  selectable service date, the current eligible hybrid fleet, and 20 uniform
  write-in rows for fuel, DEF, farebox probing, pump readings, cleaning needs,
  issues or notes, and six-digit servicer IDs.
- Added current-roster and blank daily print options. Blank forms preserve the
  selected date without pre-filling bus numbers, and both variants use the same
  one-page Letter layout, Pace mark, structural revision date, and fresh PDF
  cache version.
- Enlarged the weekly hybrid log's bus and column labels and used more of the
  available page margins for clearer handwriting and improved legibility while
  preserving its supplied one-page structure.

## 0.23.0 - 2026-08-24

- Added a source-faithful Hybrid Bus Weekly Servicing Log under Other Sheets.
  The one-page Letter form follows the supplied Sunday-through-Saturday layout,
  updates every printed date from a selectable week, and fills itself from the
  current active Gillig hybrid fleet.
- Added a dedicated `Add to hybrid service log` fleet setting for the Gillig
  hybrid model. Existing hybrid buses move off Fuel/DEF in memory without a
  production-data migration, remain on Farebox checks, and can be reassigned
  explicitly from the protected bus editor or CSV.
- Added SheetKit registration, live saved week state and history, PDF cache
  invalidation, Storybook coverage, mobile Fit/100% viewing, and regression
  tests for week boundaries and hybrid sheet membership.

## 0.22.0 - 2026-08-24

- Added a guided `Setup Lane` workflow for rebuilding the printable service
  lane in the order Inspections, Retorques, Holds, Brake Tests, and Cards. It
  reviews the replacement before applying it, removes superseded assignments,
  and opens a fresh current-date PDF after the live update is confirmed.
- Unified flags, object codes, and plain-language notes into one searchable bus
  workspace. Notes become removable chips, detail-bearing flags keep the most
  recently added bus in view, and optional inspection or retorque details warn
  without blocking a valid save.
- Streamlined bus and flag editing throughout the Lot Sheet, global search, and
  dashboard, including preserved scroll position, clearer quick actions, and
  removal of redundant instructional copy.
- Corrected the Fuel Meter Readings print layout so only the two intended
  handwriting lines appear beneath the bus-wash reason heading.

## 0.21.2 - 2026-08-20

- Enlarged the Fuel and DEF grids with equal margins on all four sides while
  keeping the Pace logo in its original position and the header text clear of
  it. The Flag Summary and other printable sheets remain unchanged.
- Matched the Farebox preview and PDF margins, lowered the form slightly, and
  moved its Pace mark inward so the logo no longer crowds the page corner.

## 0.21.1 - 2026-08-20

- Reordered Service Sheets to Fuel, DEF, Meter Readings, Bus Errors, Flag
  Summary, and Farebox across the tabs, combined preview, and print bundles.
- Refined Fuel Meter Readings with evenly spaced handwriting lines while
  preserving the approved page structure and margins.
- Balanced Farebox `Y - N` choices around the center divider and reduced its
  side and bottom margins without changing the form height or crowding the
  Pace mark.
- Expanded the Interior Cleaning checklist spacing and rebalanced its foreman
  and defect-writing sections so the form fills the page with clear bottom
  separation.

## 0.21.0 - 2026-08-20

- Added an `Other Sheets` workspace with a source-faithful Interior Bus
  Cleaning form, and added Fuel Meter Readings and Bus Errors to Service
  Sheets. The new forms support live saved state, history, blank printing,
  Letter-size PDF output, and Paper Lab/Storybook coverage.
- Expanded the Service Sheets `All` preview and print bundle with the new
  service forms, consistent page alignment, separate North/South DEF pages,
  and direct access to Edit Flags. The Service Flag Summary can now be printed
  independently.
- Added Pace marks and structural revision dates to printable sheets while
  keeping them clear of form content. The Turnover revision is placed in its
  open Legal-page header area, and Bus Errors uses an ink-saving gray marker
  cell with protected logo spacing.
- Added a Probe Serial field and clearer structured issue reporting to the
  Farebox sheet. Restored its original issue-control size, four choices, and
  print margins after the final layout review.
- Added a third handwriting line for bus-wash explanations on Fuel Meter
  Readings and strengthened PDF cache/version checks and browser coverage for
  registered paper profiles, revision marks, and combined previews.

## 0.20.7 - 2026-08-18

- Added a dedicated `Clear flags` action when editing a bus in a Lot Sheet or
  Shop spot and in the shared flag manager used across the site. Clearing flags
  preserves the bus's current location and continues through the audited live
  flag endpoint.
- Bottom-aligned the Turnover Sheet table within its Legal page so its spare
  vertical paper space appears above the form while the bottom margin remains
  consistent.

## 0.20.6 - 2026-08-12

- Restored the Turnover Sheet bay layout with separate `1ST HALF` and
  `HOLDS / NOTES` fields. The notes area has no second vehicle-number column,
  and existing second-half text is preserved as holds/notes.
- Replaced the unsupported centered service asterisk with a PDF-safe ASCII
  marker. Multiple service flags now print as `*` on Fuel, DEF, and the Service
  Lane summary instead of a missing-glyph box.

## 0.20.5 - 2026-08-12

- Restored the asterisk beside bus numbers on the Service Lane flag summary
  when a bus carries multiple service flags. The marker now uses a plain,
  PDF-safe glyph and appears consistently in the preview and generated PDF.

## 0.20.4 - 2026-08-11

- Simplified the Turnover Sheet bay section to `BAY | REASON`. Removed the
  unused second-half column and expanded each reason field through the
  remaining width of the legal-size sheet on screen and in new PDFs.

## 0.20.3 - 2026-08-07

- Freeform bus notes now save as independent custom flag chips. Pressing Enter
  or Add commits the note, clears the field for the next entry, and lets each
  note be removed without disturbing the bus's other notes or maintenance
  flags.
- Turnover fast entry uses the same behavior: recognized text still selects its
  matching flag or inspection code, while unmatched text becomes a removable
  custom flag instead of being merged into one long note.
- Existing single-note records remain readable and removable. Custom notes stay
  concise on Lot Sheet grid cells, appear in full-detail sheet and fleet views,
  sync through the existing realtime flag channel, and require no production
  database migration.
- Added data-layer, Storybook, and browser regressions for multiple notes,
  punctuation-safe persistence, legacy compatibility, individual removal, and
  bulk custom-note clearing.

## 0.20.2 - 2026-08-07

- Removed the duplicate iPhone safe-area padding between the Lot Sheet action
  bar and the main mobile navigation. Fill, Flags, Shop, Print, and Tools now
  sit directly above the Home/Lot/Sheets/Fleet/More bar without covering the
  sheet or changing print output.
- Added a mobile geometry regression using the full iPhone safe-area inset so
  the gap cannot return unnoticed. Sheet data and realtime behavior are
  unchanged.

## 0.20.1 - 2026-08-06

- Removed double-tap zoom from the Lot Sheet and every SheetKit paper viewer.
  Fit and 100% remain available through the explicit on-screen control, so
  normal taps, scrolling, selection, and drag gestures no longer compete with
  a hidden zoom gesture.
- Rebuilt long mobile editors as bounded dialog frames with one intentional
  scroll region. Flag lists and lot lists now scroll independently while their
  search controls, titles, and Done buttons remain reachable above the iPhone
  keyboard.
- Removed duplicated bottom safe-area spacing while the keyboard is visible,
  contained overlay overscroll so swipes cannot leak into the sheet behind a
  menu, and kept the mobile multi-select bar in the page layout instead of over
  the paper. The Fit control now hides during selection rather than colliding
  with bulk actions.
- Added Storybook and Playwright regressions for keyboard-reduced viewports,
  long flag and lot lists, single-owner scrolling, explicit zoom controls, and
  selection-mode geometry. Sheet data, realtime synchronization, printable
  layouts, and PDF output are unchanged.

## 0.20.0 - 2026-08-06

- Added confirmed one-tap clearing for North Lot, East Lot, Fence, R/C,
  Apron, Cards, Bays, North Lane, South Lane, and Off Property. Each action
  shows the affected bus count, preserves blocked bay spots, archives the
  current Lot Sheet when appropriate, and offers Undo.
- Location updates from the Shop and Turnover pages now send only the group
  that changed and retry the newest local value after a failed request. A
  simultaneous edit in another location is preserved instead of being
  replaced by an older whole-sheet save.
- Reworked phone overlays around the live visible viewport and safe areas.
  Long menus scroll inside their body, action rows remain reachable above the
  keyboard, nested dialogs no longer stack, and the bottom navigation yields
  until closing animations finish.
- Prevented iOS focus zoom on small printable fields without changing paper
  typography, and improved Fill Rows, multi-select, and paper pan/fit spacing.
- Expanded Storybook and Playwright coverage for long dialogs, safe areas,
  three phone sizes, nested workflows, simultaneous edits, paper geometry,
  and production PDF output. Printable sheet layouts and PDF profiles are
  unchanged.

## 0.19.5 - 2026-07-29

- HOLD is now the top-priority flag everywhere. On the Lot Sheet's printed
  "BUSES WITH FLAGS" summary, any bus carrying a HOLD files under the HOLD
  section (listed first) no matter what other flags it has, and HOLD leads
  the bus's spelled-out flag list on every sheet and menu. First print
  regenerates the cached PDFs.

## 0.19.4 - 2026-07-29

Two production hotfixes.

- Dark mode: bus numbers typed on the sheets (the Turnover BAY column, the
  bay flag notes, the Lot Sheet header fields) were rendering white-on-white
  and looked blank. On-paper inputs are now always dark ink, matching the rest
  of the sheet. Printing is unchanged.
- A bus can only be in one place at a time: adding a bus to a list (Fence,
  North/South Lane, R/C, Apron, Bay, Cards, North/East Lot) now removes it
  from any other list, bay slot, or grid spot it was in — no more
  "Fence, South Lane" double listings. Buses already double-listed clear up
  the next time they're added where they belong.

## 0.19.3 - 2026-07-29

- The Service Lane flag summary page prints noticeably bigger — larger title,
  section headers, bus numbers, and flag text with roomier rows — so it reads
  at a glance on the clipboard. First combined-service print regenerates the
  cached PDF.

## 0.19.2 - 2026-07-29

- The Lot Sheet bar gains the in-the-shop chip next to Out of Service (tap it
  to open the Shop overview), and the placement summary now reads
  "Ready for Use · In Lots · Missing" in proper case.

## 0.19.1 - 2026-07-29

Cristian's preview-review round on the density pass.

- Pan/Fit no longer shows on desktop (phones keep it), and the "Saved …"
  timestamps are gone from every sheet bar (the Lot Sheet still warns when
  it's offline and retrying).
- Recent-bus chips removed everywhere — Home, the fleet search, and the
  phone Buses tab.
- Retorque editing: adding a bus by flag no longer saves on the first tire
  tap (the row used to re-sort mid-entry and jump away). Pick all the tires,
  then press Save to add the bus. Tire names are now Left/Right instead of
  Curbside/Roadside.
- The Shop page now hosts editors for North Lane, South Lane, R/C, and Off
  Property — the lists that had no editor of their own. The "in the shop"
  count still means Apron + Bays + Cards only.
- The Turnover bar shows live Usable / Out of Service / in-the-shop chips.
- Farebox sheet: SERV column narrowed with the space given to a longer
  Other line, Other now has its own checkbox (auto-checks when a reason is
  written), Y / N spread apart for easier circling, and the side margins
  slimmed for more writing room. Old saved sheets load unchanged; the
  first print regenerates the PDF.
- "On grid" now reads "Ready for Use" across Home, the Lot Sheet bar, and
  the phone Tonight board.

## 0.19.0 - 2026-07-29

Desktop density and fewer-clicks pass — chrome only; sheets and print output
untouched.

- The whole desktop chrome is tighter: compact controls, slimmer sidebar
  (with a new Collapse toggle that shrinks it to an icon rail), and a 52px
  header. Phones keep full touch sizing.
- One search: the header fleet search is now THE bus search — press "/" or
  Ctrl+K from anywhere, get recents, and act on the result (Open on Lot
  Sheet now also works while already on the Lot Sheet; new Edit flags
  button opens the flag editor right from the search result). The duplicate
  per-page Find bus boxes on the Lot, Turnover, and Shop pages are gone.
- One title: sheet toolbars and page headers no longer repeat the page name
  the header already shows — the paper and content start a full band higher
  on Lot, Turnover, Fuel/DEF, Farebox, Work Order, Service, Shop, Staffing,
  and Object Codes.
- Print PDF is a split button: click prints as always, the arrow offers
  Print blank (and lane copies where they exist) without opening More.
- Home is a cockpit: the hero banner is gone; one dense action row (Open
  Lot Sheet, Fill Rows, Work Order, Service Sheets) plus recent-bus chips,
  with the metrics and panels right below.

## 0.18.5 - 2026-07-28

- Farebox sheet: new "Probed & Dumped" column — a Y / N per bus that servicers
  circle (tap on screen, pen on paper), so every serviced farebox gets written
  down. Prints exactly as marked; blank forms print plain letters to circle.
- Farebox sheet: "Bypassed" checkbox joins No Power / Won't Probe in the
  "why won't it probe" column.
- Old saved farebox sheets load unchanged; first print after the update
  regenerates the cached PDF with the new layout.

## 0.18.4 - 2026-07-24

- Restored vertical touch and wheel scrolling inside the full-screen Fill Rows
  workflow while keeping its header and Done action fixed and reachable.
- Added an app regression check that scrolls from the first Fill Rows inputs to
  the final row on a phone-sized viewport.

## 0.18.3 - 2026-07-24

- Added one shared mobile paper viewer for Fuel, DEF, Farebox, Flag Summary,
  and legal-size Turnover sheets. Each opens at true 100% paper size with
  contained two-axis panning and can switch to a complete-page Fit view.
- Made multi-page Farebox previews fit one full printed page at a time while
  retaining vertical page-to-page scrolling, like a standard PDF reader.
- Kept service-sheet tabs, dates, selectors, and viewer frames inside narrow
  phone viewports, including automatic centering of the selected long tab.
- Inset the mobile navigation from curved screen edges and the home indicator,
  reserved matching content space above it, and kept full-screen directory
  footers reachable.
- Preserved all desktop paper geometry and print markup. PDF versions and
  output remain unchanged.

## 0.18.2 - 2026-07-24

- Expanded the Fuel and DEF tables into 25% of their former left, right, and
  bottom white margins while preserving the existing top spacing and text size.
- Kept normal Fuel and DEF cell text centered horizontally and vertically, with
  flagged bus cells continuing to center the flag and bus number as one group
  so neither value overlaps the other.
- Updated the affected SheetKit render versions so PDF caching cannot reuse
  pre-change Fuel, DEF, or combined service-sheet output.

## 0.18.1 - 2026-07-24

- Fixed the GitHub verification runner by installing the Chromium binary used
  by Storybook interaction tests before the full verification pipeline runs.
- Updated the checkout and Node setup actions to their Node 24-compatible
  releases, removing the runner's deprecated Node 20 action warning.

## 0.18.0 - 2026-07-24

- Rebuilt the application UI on a Pace-owned React Aria foundation with shared
  buttons, fields, menus, dialogs, navigation, page states, safe-area handling,
  light/dark themes, and CSS Modules. Storybook now documents and tests these
  controls independently so feature work no longer depends on fragile global
  application CSS.
- Finished the responsive operations shell: desktop content clears the fixed
  sidebar and header, mobile fleet-placement cards open useful bus lists, long
  dialogs keep their actions reachable, and global bus search opens live bus
  details instead of redirecting blindly to the Lot Sheet.
- Added SheetKit with a typed sheet registry, Zod validation, storage adapters,
  exact Letter and Legal profiles, reusable paper viewport/page primitives, and
  `npm run sheet:new` scaffolding for future forms.
- Added Paper Lab and visual regression coverage for both themes, long phone
  menus, safe areas, Letter/Legal geometry, and mobile paper fitting. Existing
  paper content remains on its trusted markup and retains its physical layout.
- Made PDF generation profile-driven and deterministic: each print captures one
  immutable data snapshot, waits for fonts and images, uses content-addressed
  cache versions, and renders the declared physical page. Automated tests now
  call every registered PDF route and verify page counts and MediaBoxes.
- Fixed blank Work Orders producing a second empty page, kept blank Lot Sheets
  to page one, and confirmed Turnover renders as true 8.5 x 14 Legal while the
  other registered sheets remain 8.5 x 11 Letter.
- Hardened realtime Lot Sheet collaboration with stable operation ids,
  idempotent retries, atomic bus moves, granular clear/lock operations, a
  durable browser outbox, visible offline retry state, and paged catch-up that
  cannot skip edits beyond the former 500-operation window.
- Added integration and unit coverage for duplicate delivery, concurrent edits,
  last-writer behavior, atomic moves, outbox recovery, operation paging,
  desktop wheel scrolling, mobile sheet access, and print-mode chrome removal.

## 0.17.1 - 2026-07-24

- Excluded the JUDI support vehicle from every fleet total, placement group,
  missing list, off-property count, and flagged-bus summary.
- Made off-property a separate, mutually exclusive fleet state instead of
  including it in Out of Service, even when an older grid or lot placement
  remains on the sheet.
- Added dedicated Off Property overview cards to the desktop and mobile home
  pages, with the existing drill-down list available from the desktop card.

## 0.17.0 - 2026-07-24

- Promoted the Maintenance Logistics redesign from preview: the responsive
  operations dashboard, navigation, light/dark themes, and mobile hubs now
  surround the existing live sheets without changing sheet data or print
  markup.
- Fixed Fleet search results and other phone bus cards being covered by the
  bottom navigation. Dialog bodies now scroll within the available viewport
  while their action footer remains reachable above the tab bar and keyboard.
- Added Fleet to the main navigation and page switcher, so `/buses` is labeled
  correctly instead of falling back to "Lot Sheet" on phones.
- Renamed the Lot Sheet's phone action drawer from "More" to "Tools", tightened
  redundant mobile sheet toolbars, and centered dashboard icons precisely.
- Carried forward the remaining useful UI polish from PR #2: intentional
  loading skeletons and cleaner mobile service-page hierarchy.
- Verified print readiness for Lot, Turnover, Fuel, DEF, Farebox, Work Order,
  and blank service sheets; print/PDF layout and `PDF_VERSION` are unchanged.

## 0.16.0 - 2026-07-24

- Added an alternate Maintenance Logistics interface for preview: a deep navy
  operations sidebar, compact fleet command bar, photographic garage banner,
  live readiness metrics, fleet distribution, available staffing, exception
  monitoring, and streamlined daily-action panels.
- Reworked the phone home, bottom navigation, and full-screen Sheets and More
  hubs to match the new interface in both light and dark mode with real icons,
  safe-area spacing, and reliable scrolling.
- Restyled shared application controls, page headers, admin surfaces, and
  toolbars without changing the live sheet data model, paper sheet markup, or
  print/PDF styles.

## 0.15.1 - 2026-07-24

- Fixed the Lot Sheet's "More" sheet on phones being partly hidden behind the
  bottom tab bar: the bar sat on top of the sheet's last rows, so Clear Grid
  and Clear Lots couldn't be tapped. The sheet now layers with the other
  dialogs, above the tab bar, and the scrim dims the whole screen.

## 0.15.0 - 2026-07-24

- New phone navigation: a bottom tab bar on every screen — Tonight, Lot,
  Sheets, Buses, More — so there is always a one-tap way anywhere. The Lot
  Sheet's action dock sits above the bar, never on top of it.
- Tonight: phones now open a floor-friendly status board (usable / out of
  service, missing buses, lot progress) instead of the squeezed desktop
  dashboard. Desktop keeps the full dashboard; both read the same live data.
- New Buses tool on phones: type or tap a bus → its card with live location,
  flags, tonight's fuel/DEF/farebox, and one-tap Flags or Move (to a lot, an
  open shop bay, or an empty grid spot — one atomic change, so a bus can
  never be in two places).
- Sheets hub: every paper one tap away (Lot, Turnover, Service sheets with
  Fuel/DEF/Farebox shortcuts, Work Order), each shown exactly as printed —
  fixed size, pan to move around, no zoom controls, tap to edit as always.
- More hub: Shop, Staffing, Object codes, and the light/dark switch.
- The sheets themselves are untouched, on phones and desktop alike; print
  output is unchanged.

## 0.14.1 - 2026-07-23

- Fixed phones being unable to scroll to the bottom of tall sheets (Turnover
  and the other service pages): a vertical swipe on the paper was being
  swallowed by the sheet's pan container instead of scrolling the page, which
  also left a dark band under the sheet. Horizontal panning is still contained,
  and the Lot Sheet's fixed viewer is unaffected.
- Phone dialogs now track the on-screen keyboard's real height (ported from
  the /m experiment): the flag editor, tall dialogs, dropdown menus, and the
  Lot Sheet's More menu shrink to sit fully above an open keyboard, so inputs
  and action buttons can't hide underneath it.
- Desktop and print output unchanged.

## 0.14.0 - 2026-07-23

- Fixed the phone "More" menu sometimes appearing but ignoring every tap: its
  open state no longer depends on an animation frame that could be delayed or
  dropped, so it is always clickable the moment it appears.
- Phone dialogs and menus now respect notches, rounded corners, and the home
  indicator; long dialogs keep their header and action buttons fixed with one
  reliable scrolling middle, so Close / Done / Save are always reachable.
- Dialog close buttons and small dialog actions are full thumb-size on phones,
  and the More menu's bottom rows can no longer be clipped by the screen edge.
- Unified menu/dialog layering on phones so nothing can appear underneath the
  action dock, toolbar, or navigation again.
- Desktop and print output are completely unchanged.

## 0.13.2 - 2026-07-17

- Restored mouse-wheel scrolling over the paper on every desktop sheet by
  allowing vertical wheel input to continue to the page while keeping wide
  sheet panning contained horizontally.
- Kept phone sheet scrolling and all print/PDF geometry unchanged.

## 0.13.1 - 2026-07-15

- Simplified the Farebox sheet to three columns by removing the Probed &
  Emptied field and moving Serv directly beside Bus.
- Renamed the expanded handwriting area to "IF FAREBOX WON'T PROBE, WHY?" and
  gave it all reclaimed table width while making Serv about 4px wider.
- Kept the Farebox browser preview and printable North/South sets on the same
  exact Letter-page table geometry without deleting older saved check data.

## 0.13.0 - 2026-07-15

- Reworked the phone Lot Sheet into a paper viewer: the unchanged Letter sheet
  now pans inside a fixed-height viewport while the page and navigation stay put.
- Added a five-button mobile action dock for Fill, Flags, Shop, Print, and More.
  The scrollable More sheet retains Find Bus, fleet status, selection, previous
  sheets, sharing, blank printing, maintenance details, and both clear actions.
- Added Fit and 100% viewing modes plus double-tap zoom that returns to the
  tapped area when expanding the sheet.
- Replaced the cramped mobile page select with a full-screen page switcher built
  from the shared navigation list, including descriptions and current-page state.
- Added a compact mobile Lot Sheet status pill and one-tap bus search in the top
  bar, both wired to the existing live status and search behavior.
- Kept multi-select controls above the phone action dock and made all sheet
  scrollers contain two-axis touch panning without creating page-level overflow.
- Simplified the desktop sidebar, brand treatment, buttons, and toolbar surfaces
  with calmer weights, flatter controls, and less visual decoration.
- Print routes and PDF geometry are unchanged; mobile viewer controls are not
  rendered in Lot Sheet print mode.

## 0.12.0 - 2026-07-15

- Rebuilt Service Sheets around one full-width navigation and print bar with a
  shared date, blank/flag options, and exact print previews for every sheet.
- Fuel, DEF, and Farebox now use the same letter-page geometry on screen and in
  generated PDFs, including the corrected full-width Farebox layout.
- Both Lot Sheet pages now use the same Letter dimensions and internal margins
  on screen as in generated PDFs, without changing sheet editing or page-two
  content.
- Added a small Pace mark to Fuel, DEF, Farebox, and Service Lane pages
  without changing their printable table geometry. Turnover remains unbranded.
- Flag Summary is now its own Service Sheets tab. It is excluded from
  individual sheet PDFs and appears once at the end of a flagged Print All.
- Print All now produces Fuel, both DEF lane copies, all Farebox lane copies,
  and the optional single Flag Summary in the same order shown in the preview.
- Farebox now matches Fuel/DEF's 16px sheet text, uses a larger title and taller
  column headings, labels checks as "Probed & Emptied," and places page numbers
  in the bottom-right margin. Its servicer field is wider without reducing the
  Notes field, and totals appear at bottom-left only on each lane set's final
  page. DEF Start and End lines are now equal length.
- The standalone service-lane summary uses a cleaner "Service Lane" heading
  and a larger printed date.
- Farebox Notes now has separate "No Power" and "Won't Probe" checkboxes plus
  an Other write-in line; existing notes remain in Other.
- The DEF header now uses fixed, non-overlapping zones for its date, N/S lane,
  and equal Start/End fields.
- Service Sheets now offers only filled Print PDF and Print Blank actions;
  blank DEF/Farebox forms retain plain N / S, and Farebox blanks omit the date.
- Farebox now uses 32 taller rows per page, preserving four-page lane sets while
  giving the Other write-in line more handwriting room.
- Farebox removes the toolbar completion counter and labels its reason column
  "If No, Why?" to make the Y/N workflow explicit.
- Fuel, DEF, and Farebox cells now share explicit middle alignment and uniform
  line-height so text placement stays consistent through the final row.
- The Farebox header now distributes its title, date, and N/S lane marker
  across the full printable width.

## 0.11.0 - 2026-07-15

- Service Sheets now uses the same header + tabs layout as Staffing/Admin, with
  a new "All" tab that shows every sheet on one page.
- New "Print Blank (all sheets)" on the All tab: one PDF with a blank Fuel, a
  blank DEF (no N/S indicator), and one blank Farebox set — no flags, no
  detailed flag list, ready for the clipboard stash.
- Regular prints always include the flags now, so the "Print with flags"
  checkbox is gone. DEF and Farebox print an N-circled copy and an S-circled
  copy in one PDF — no more circling the lane by hand.
- Farebox: the sheet is now real letter-size pages (35 uniform rows each,
  "Total · Page X of Y" on every page) instead of one long strip, the header is
  much more compact, and "Probed & Dumped" is a circle-able Y / N — tap it on
  screen, or circle it with a pen on paper. The last page is padded with empty
  same-size slots for writing in buses serviced more than once in a night.

## 0.10.0 - 2026-07-15

- New Farebox sheet (Daily Fare Box Checks): every service-lane bus gets a row
  with one Probed & Dumped box, the servicer, and a notes line for why a box
  wasn't done. Fill it on screen or print it (2 copies — north & south lane)
  for the clipboard; the printout flows across pages with the title and column
  headers repeating on every page.
- Fuel, DEF, and the new Farebox sheet now live together on one "Service
  Sheets" page with tabs (each tab notes how many copies to print at shift
  start). The sidebar shows one entry instead of two; /fuel and /def links
  still work.

## 0.9.0 - 2026-07-15

- The Lot Sheet's bus flags now update live: a flag changed from any other
  device appears on an already-open Lot Sheet within about a second, instead of
  waiting for a reload. (It was the last screen still loading flags once.) If
  the flag service is unreachable, PDFs still render — with empty flags —
  instead of timing out.
- Made the heavy list pages fast: the admin Fleet editor no longer re-renders
  all 130+ rows on every keystroke or single-row edit, off-screen rows on the
  Fleet / Object Codes / Flag Editor lists skip layout and paint entirely, and
  searching stays responsive while long lists re-filter in the background.
- Menus that open on tap (Edit Flags, Fill Rows, Prev Sheets, lot editors, the
  CSV editor) now load on first use instead of with every page, trimming
  15-66kB of JavaScript per page.
- Maintainability: LotSheet.tsx shrank from 2,219 to 1,853 lines (grid cells,
  the Shop menu, and the status modals moved to their own files) and the
  6,900-line stylesheet became 9 ordered partials — both verified identical in
  behavior and byte-identical in built CSS output, so nothing printed changes.

## 0.8.1 - 2026-07-13

- Flag notes and the "Other" hold reason now save automatically — as you type, on
  blur, and when you close the menu — so you no longer have to press Enter first.
  (A focused input that gets removed when a dialog closes never fired its blur, so
  the last thing typed could be lost.)

## 0.8.0 - 2026-07-13

- Completed the shared/live data migration: the Fuel, DEF, Turnover, Shop,
  Seniority, and Work Pick screens now read flags and the employee roster from the
  same cached, deduplicated source as Home, so a flag or roster change appears on
  every screen within about a second — no more per-screen polling. Each sheet's
  own state and autosave are unchanged.
- Added an error boundary: if one screen hits an unexpected error it shows a
  friendly "try again" card instead of a blank page.
- Added continuous integration: type-check, tests, and a production build run
  automatically on every push and pull request.

## 0.7.1 - 2026-07-13

- Pinned the Node.js version to 24.x (matching the Vercel project + local dev) so
  a future Node release can't silently change the deploy runtime.
- Removed the unused full `puppeteer` dev dependency (only `puppeteer-core` is
  used at runtime) and the now-unneeded `.npmrc`, clearing the build warnings.

## 0.7.0 - 2026-07-13

- Overhauled PDF generation for reliability and speed while keeping the exact
  print layouts. One long-lived headless browser is now reused across renders
  (a fresh page per PDF) instead of launching a browser every time — this fixes
  local generation on Windows (concurrent renders no longer fight over the temp
  profile) and makes warm requests much faster.
- The print view no longer holds the real-time connection open, and rendering
  waits for the page's own "ready" marker (and web fonts) instead of full network
  idle — so a background request can't stall a print. Every sheet's PDF now
  generates in about a second, even several at once.

## 0.6.0 - 2026-07-13

- Added a test suite. Vitest covers the business logic (availability including the
  overnight day-attribution, fleet stats) and the data layer end-to-end against an
  in-memory PGlite database — 19 tests. `npm run verify` now runs the tests
  between the type-check and the build.
- Added a Playwright end-to-end smoke scaffold (`npm run e2e`) for whole-page
  rendering checks; run `npx playwright install chromium` once first.

## 0.5.0 - 2026-07-13

- Added real-time sync: a single change token bumps on every shared-data write,
  and an /api/live long-poll returns the instant it advances, so the dashboard
  and shared data refresh within about a second of any change on any device —
  without each client polling on a fixed interval.
- Query refetch intervals are now generous fallbacks; the live signal handles
  immediacy.

## 0.4.0 - 2026-07-13

- Introduced TanStack Query for shared, cached, deduplicated server state, and
  rebuilt the Home dashboard on it — one cache instead of five separate polling
  loops. Reusable hooks (sheet, flags, bus master, employees, work pick) are
  ready for the rest of the app to adopt.
- Moved the admin-unlock state to a Zustand store, so every gated screen
  (Seniority, Work Pick, Admin Tools) shares one reactive unlock instead of each
  keeping its own copy — unlocking anywhere unlocks everywhere for the session.

## 0.3.0 - 2026-07-13

- Replaced the hand-rolled data layer with a single typed one (Drizzle ORM). The
  same queries now run in every environment: Neon/Postgres in production, an
  embedded PGlite database in local development — no more separate JSON-file dev
  backend that could drift from production.
- Added Zod validation at the API boundaries (flags, employees, keyed state), so
  malformed requests are rejected with a clear 400 instead of reaching storage.
- No data migration: production keeps its existing tables and the same idempotent
  schema setup; storage isolation for previews is unchanged.

## 0.2.0 - 2026-07-13

- Upgraded to Next.js 16 and React 19 (from Next 14.2 / React 18).
- Migrated the config to the stable `serverExternalPackages` and top-level `outputFileTracingIncludes`, and removed the OneDrive-era webpack cache workaround (the repo now lives on a local drive).
- Made the dynamic `[key]` API routes await their params, per the Next 15+ async request API.
- Builds now use Turbopack by default.

## 0.1.18 - 2026-07-13

- Added a new Staffing section to the sidebar with a Seniority list and an editable Work Pick schedule.
- Seniority shows the shop seniority roster (sortable, searchable); editing is unlocked with the admin password.
- Work Pick mirrors the printed schedule — every shift, its hours, each person's worked/off days, and break times — pre-loaded with the current pick and editable for future picks.
- Added an "Available Now" section on Home that counts, by role bucket (Mechanics vs. Cleaner/Janitor/Servicer/Utility), who is on the clock based on the current Chicago day and time, including overnight shifts. Tap a bucket to see who.
- Availability now attributes each shift to the day where most of its hours fall, so an overnight 3rd shift labeled "Monday" is counted as in progress from Sunday night through Monday morning.
- Added an employee availability status (Time Off, Vacation, Out of Service, Sick, Light Duty, Leave) editable in the Seniority roster; unavailable employees are excluded from "Available Now" and struck through on the Work Pick.
- Moved employee editing out of Admin Tools into Staffing › Seniority.
- Staffing and Admin Tools each show a single sidebar entry (their in-page tabs handle the rest), and the roster/pick editors have a Done button to leave edit mode.
- Simplified Seniority sorting to the column headers alone, with the active column highlighted, and fixed the header buttons showing as white boxes in dark mode.
- Flattened the sidebar into a single list of destinations under Home, with Admin Tools and the Audit Log pinned at the bottom.
- Added a search box on the Work Pick that highlights an employee's spot(s) on the schedule (by name or ID) instead of filtering the list, and scrolls the first match into view.
- The Lot Sheet "Usable / Out of Service" chip and the Home "Out of Service" card now open a list of each unusable bus with where it is and why (its flags), instead of the Missing dialog.

## 0.1.17 - 2026-07-10

- Renamed service readiness to Usable and Out of Service on Home and the Lot Sheet status bar.
- Added live drill-down menus to every Home fleet tile, including each bus's current grid, lot, shop, or off-property location.
- Kept fleet setup text fields focused while editing instead of remounting them after every keystroke.
- Focused flag search automatically when a bus flag editor opens.
- Added a confirmed Remove from all action to every By Flag result, with one saved and audited update per bus.

## 0.1.16 - 2026-07-10

- Reworked search and admin text fields so the full visible control is clickable, with a neutral outlined focus treatment instead of nested blue focus boxes.
- Added consistent native date pickers to the Lot, Turnover, Fuel, DEF, and Work Order sheets while preserving their stored and printed date formats.
- Kept Utilities and Admin Tools permanently visible in the desktop sidebar.
- Reduced heavy typography across navigation and admin pages, and removed the unintended card styling from Fleet rows.
- Added Ready for Service and Not Ready for Service indicators using live sheet locations, plus an Off Property status card on Home.

## 0.1.15 - 2026-07-10

- Removed repeated inspection shortcuts such as C-24 from flag displays when the linked object-code description already identifies the inspection type.
- Kept inspection details descriptive in compact fuel and DEF summaries that do not list object-code flags separately.
- Expanded the Flag Editor to all 371 object-code flags with Daily Flags and Object Codes filters.
- Separated bus models, inherited model tags, and Standard/Pulse wraps while preserving the existing slash-separated sheet badges.
- Added editable model definitions so changing a model tag updates every linked bus without editing buses one at a time.
- Included fleet appearance configuration in PDF cache signatures so tag text and color changes invalidate old printouts.

## 0.1.14 - 2026-07-10

- Added sortable employee columns and a mobile-friendly sort control for names, employee IDs, seniority, hire dates, and classifications.
- Linked every inspection chip to its authoritative object-code flag, including all A/B/C mileage intervals.
- Added Transmission PM-75000 as an inspection option linked to object code 1375.
- Recognized typed inspection shorthand such as C-24, PMC-24000, full PM descriptions, and transmission PM wording instead of saving them as Other notes.
- Normalized existing saved inspection options so their matching object-code flags appear automatically.

## 0.1.13 - 2026-07-10

- Spelled out object-code descriptions on-screen and in PDFs for the Turnover sheet and Buses with Flags summary while keeping compact Lot Sheet cells short.
- Imported the provided 43-person employee roster by employee ID without replacing existing employee records.
- Added separate Shop Seniority and Pace Hire Date fields to the employee editor.

## 0.1.12 - 2026-07-10

- Changed selected object-code flag chips to lead with the object-code description while keeping the number visible as supporting metadata.
- Fixed touch scrolling in mobile lot editors and other long menus.
- Standardized live fleet totals: lots are North, East, and Fence; shop is Apron, Bays, and Cards; every other known location and off-property bus stays out of Missing.
- Turned the Turnover sheet's 1st Half bay field into fast flag-or-note entry that updates the bus's universal flags.

## 0.1.11 - 2026-07-09

- Split Admin Tools into dedicated pages (Flag Editor, Bus Lists, Employees) with a shared tab bar instead of pop-up dialogs.
- Redesigned the Flag Editor as a searchable list you tap to edit one flag at a time, keeping every existing option.
- Made a flag's object codes a searchable dropdown that supports attaching several codes per flag.
- Reworked Bus Lists so you can add and remove bus types, edit each type's code and color, and give a bus more than one type.
- Added Standard to the bus type list and showed each bus's model (now editable) in the fleet list.
- Expanded employees to first name, last name, badge, start date, and classification; existing names migrate automatically.

## 0.1.10 - 2026-07-09

- Added true custom hex colors for admin-managed flags.
- Split flag color from priority so priority controls ordering while color controls presentation.
- Applied configured flag colors to flag pills and Lot Sheet cell/front flag text.
- Added color picker, hex input, and preset swatches to the Admin Tools Flag Editor.
- Bumped the PDF cache version so printed sheets regenerate with the new flag color model.

## 0.1.9 - 2026-07-09

- Added a protected Admin Tools sidebar section with Flag Editor, Bus Lists, and Employees.
- Kept the public Object Codes utility separate from administrative configuration.
- Added shared flag display configuration for names, sheet aliases, severity color, departments, quick chips, always-print behavior, aliases, and linked object codes.
- Moved Bus Lists and Employees out of the Shop section and behind the shared admin password session.
- Added audit logging for flag configuration changes.

## 0.1.8 - 2026-07-09

- Fixed the mobile header so Audit Log no longer appears twice.
- Gave the mobile sheet picker more room and kept the compact top bar focused on navigation, theme, and version.
- Added a mobile Lot Sheet bottom action bar with Fill Rows, Flags, Shop, and Print.
- Added a Pan/Fit view toggle for phone users reviewing the wide Lot Sheet.
- Simplified the phone Lot Sheet toolbar so search, status, Select, and More stay usable without crowding daily actions.

## 0.1.7 - 2026-07-08

- Made every object code assignable as a flag through the flag editor search.
- Kept object-code flags out of the quick-pick chips so daily flagging stays usable.
- Reworked the flag editor helper text so it no longer looks like a second search field.
- Added a reusable flag-detail definition layer for future sub-flag/detail expansion.

## 0.1.6 - 2026-07-08

- Added a collapsible Utilities sidebar section with an Object Codes page.
- Added a searchable object-code reference from the provided Pace object-code photos.
- Linked existing high-level flags to starter object-code metadata and made flag search match those codes.
- Added Follow Up as a quick chip inside the inspection type picker while keeping it as its own flag.
- Clarified the flag editor search/add fields so the lower input no longer reads like a dead search box.

## 0.1.5 - 2026-07-08

- Added GitHub Codespaces devcontainer setup for portable repo access.
- Added `AGENTS.md` with branch, handoff, data-safety, and verification rules.
- Added `npm run verify` for a single TypeScript/build pre-push check.

## 0.1.4 - 2026-07-08

- Fixed Lot Sheet time/date so automatic Chicago time is display-only and cannot overwrite shared sheet data.
- Preserved cell and lot edits made while a save is in flight by merging them with the saved server response.
- Preserved manually typed time/date values with explicit override markers.
- Added the app version under System in the sidebar for quick production verification.
- Returned sheet revision numbers from the sheet API so live edit polling starts from the correct revision.

## 0.1.3 - 2026-07-07

- Restored Fill Rows as a full-screen workflow that covers the app sidebar.
- Fixed dialog scroll locking so the sheet no longer shifts when menus open.

## 0.1.2 - 2026-07-07

- Fixed printed sheet dates/times to use Chicago, IL time.
- Updated PDF cache keys so printouts refresh when Chicago print time changes.
- Kept user-entered time/date values while autofilling blank fields.
- Changed Fill Rows to open as a normal modal instead of a full-screen manager panel.

## 0.1.1 - 2026-07-07

- Added the new sidebar navigation layout with clearer sheet and tool sections.
- Updated the Work Order sheet to better match the provided Pace sample and logo.
- Improved Lot Sheet printing so the printed time/date reflects the print moment.
- Added AM/PM plus military time formatting for the Lot Sheet timestamp.
- Added `Print Blank` from the Lot Sheet More menu; it opens a one-page blank PDF.
- Preserved manual time/date edits when a user overrides the automatic values.
- Fixed menu layering and Bus Lists password modal layout issues.
