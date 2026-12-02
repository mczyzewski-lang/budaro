# Google Ads lead generation for high-ticket home builders (modular / prefab / custom / ADU), 2025–2026

> Method note for the report writer: in this research session, direct page fetching was blocked by the network policy (support.google.com, localiq.com, searchengineland.com did not resolve). Every finding below comes from web-search result extracts of the linked pages, not from a full read of the page. Figures quoted from Google Help and LocaliQ were returned as verbatim snippets and are consistent across several queries, but they should be spot-checked against the linked page before being published in a client deliverable. Agency blog figures are self-reported and are labelled as such.

## 1. Account / campaign structure: brand vs non-brand, keyword themes, match types, negatives

### Takeaway
Sources specific to builders converge on structuring Search by intent (brand, generic category, designs/models, competitors) rather than by geography or product type, starting on tight match types and adding broad match only once conversion data exists. Negative lists for construction consistently cover job-seekers, DIY, plans, materials/supplies and courses; no source gives a ready-made list for modular homes in Polish.

### Cited Findings
- Modular home builder case (Western Australia, agency-reported, year not stated in extract): the agency restructured campaigns by intent into brand, generic, home designs and competitors, and judged each on cost per conversion; Google Ads conversions rose from 190 to 531 year over year and cost per conversion fell from AUD 38.64 to AUD 13.21. "Conversion" definition not given. — [PWD modular home builder case study](https://pwd.com.au/our-work/modular-home-builder/)
- Regional US home builder case (agency-reported): switching the brand campaign from broad match with brand controls to phrase match cut cost per lead by 44% and average CPC by 42%. — [Digital Third Coast case study](https://www.digitalthirdcoast.com/our-work/case-studies/b2c-homebuilder-brand-campaign-performance)
- Vendor guide for home builders: start with tight, high-intent keywords (examples given: "custom home builder", "build on my lot"); hold off on broad match until there is conversion data, because broad match spends on irrelevant variants until conversion data trains the algorithm; launch Performance Max only after Search campaigns are established. — [Graphed, Google Ads for Home Builders](https://www.graphed.com/blog/google-ads-for-home-builders)
- A real-estate rebuild case study describes the common failure as campaigns organised by geography and property type rather than by intent; the fix was restructuring around buyer intent. The same publisher's home-services case used layered negative lists per service category instead of one shared list. (Vendor content, self-reported.) — [groas real estate case](https://groas.com/post/real-estate-google-ads-lead-quality-buyer-intent-rebuild-case-study.md); [groas home services case](https://groas.com/post/home-services-google-ads-lead-quality-booked-jobs-case-study.md)
- Negative keyword seeds named across builder-focused sources: "jobs", "salary", "DIY", "course", "apprentice", "plans", "materials", "supplies", plus competitor names where not wanted. — [Graphed, Google Ads for Builders](https://www.graphed.com/blog/google-ads-for-builders); [Graphed, Google Ads for Construction Companies](https://www.graphed.com/blog/google-ads-for-construction-companies)
- Negative keywords do not expand to close variants the way positive keywords do, so singulars, plurals and misspellings must be added deliberately. — [Graphed, Google Ads for Construction Companies](https://www.graphed.com/blog/google-ads-for-construction-companies)
- Tennessee custom home / barndominium builder (agency-reported): tightening campaign filtering moved cost per lead from USD 454 to USD 239 while qualified leads rose 300%. — [Creekside Marketing Pros case study](https://creeksidemarketingpros.com/case-study-digital-marketing/urcovered-construction/)
- Custom-home guide: the metric to judge campaigns on is cost per signed contract, not cost per lead; break-even is derived from gross profit per home × close rate. — [DataLatte, Google Ads for Custom Home Builders (2026)](https://datalatte.pro/blog/google-ads-for-custom-homes)
- Google's own position on brand traffic: use brand exclusions rather than negative keywords to keep campaigns off brand searches (they also cover misspellings); use negatives "only for essential brand safety needs or to block completely irrelevant terms". Account-level negative keywords apply to all campaigns serving on Search and Shopping inventory. — [Google Ads Help, brand exclusions](https://support.google.com/google-ads/answer/14505308?hl=en); [Google Ads Help, negative keywords in PMax](https://support.google.com/google-ads/answer/15726455)
- Brand settings for Search campaigns began moving into AI Max for Search from 27 May 2025. — [Google Ads Help, new brand settings](https://support.google.com/google-ads/answer/13729701?hl=en)

### Inferences
- For a 6-model catalogue a workable intent split is: (1) brand; (2) category generic ("domy modułowe", "domy prefabrykowane", "dom modułowy całoroczny"); (3) price/cost ("dom modułowy cena", "ile kosztuje", "do 300 tys."); (4) size/model ("dom modułowy 70 m2", "dom do 70 m2 bez pozwolenia" style queries); (5) producer/builder ("producent domów modułowych"); (6) competitors. This mirrors the PWD brand / generic / designs / competitors split; the Polish keyword examples are illustrative, not sourced.
- Separating price-intent and size/model-intent ad groups lets the ad and landing page answer the exact query (see section 6), and lets CRM-stage data show which intent theme produces sales rather than form fills.
- A Polish negative list would need local equivalents of the sourced English categories (praca/zarobki, projekt/projekty za darmo, używane, wynajem, samodzielnie/DIY, kurs, materiały) plus product-adjacent junk (holenderskie/mobilne, na kółkach, kontenery, altany, domki narzędziowe). This list is an inference from the sourced categories and from the task brief, not from a source.

### Gaps
- No source found that publishes a negative keyword list specifically for modular/prefab homes, nor any Polish-language one.
- No sourced data comparing conversion or sale rates of price-keywords vs builder-keywords vs size-keywords for home builders.
- No sourced guidance on competitor-keyword campaigns for prefab builders beyond their presence in the PWD structure.

## 2. Performance Max, Demand Gen and YouTube for lead gen

### Takeaway
Google and practitioners agree on the mechanism: when the conversion goal is a raw form fill, PMax (and other broad-inventory campaigns) optimise toward the cheapest form fills, including spam; the sourced safeguards are offline/qualified-stage conversions as the bidding goal, spam filtering on the form, negatives and brand exclusions. Demand Gen cannot use value-based bidding until it reaches roughly 50 conversions in 35 days, which a high-ticket builder is unlikely to reach on qualified-lead events.

### Cited Findings
- Google, PMax best practices for lead gen: review search term insights and add irrelevant terms as negatives at campaign or account level; "optimize to deeper funnel conversion actions where possible"; to reduce form spam, add qualifying questions, reCAPTCHA and server-side validation; lead-specific goals such as "qualified lead" or "request quote" come with built-in protections against invalid traffic; if using enhanced conversions for leads or offline imports, upload "regularly, ideally daily". — [Google Ads Help, PMax best practices for lead generation](https://support.google.com/google-ads/answer/13775965?hl=en)
- Campaign-level negative keywords were rolled out to all PMax campaigns in 2025 (apply to Search and Shopping inventory); shared negative keyword lists for PMax were added in August 2025. — [Google Ads Help, more visibility and control in PMax](https://support.google.com/google-ads/answer/16451273); [Google blog, new PMax features 2025](https://blog.google/products/ads-commerce/new-performance-max-features-2025/)
- Search Engine Land: without offline conversion data, PMax for lead gen is prone to bringing in spam; where offline conversions cannot be uploaded in time (long sales cycles), lead scoring is the alternative signal; blocking bots with invisible reCAPTCHA stops the conversion tag firing on spam. — [SEL, Why PMax for lead gen often fails](https://searchengineland.com/why-performance-max-lead-generation-fails-make-it-work-393038)
- Further practitioner coverage of the same issue. — [SEL, How to reduce low-quality leads from PMax](https://searchengineland.com/how-to-reduce-low-quality-leads-from-performance-max-campaigns-468687) (page could not be opened; cited only as existing coverage)
- WebFX (Aug 2025): offline conversion imports are "your best defense against spam leads from PMax"; even successful PMax campaigns can generate more spam than a typical campaign. — [WebFX, PMax for B2B lead gen](https://www.webfx.com/blog/ppc/pmax-for-b2b-lead-gen/)
- ClickCease (fraud-prevention vendor): if the campaign sees spam leads as successful conversions it may look for more users resembling the spam source. — [ClickCease](https://www.clickcease.com/blog/?p=11024)
- One home-builder PMax case exists (agency-reported): 118 leads in 30 days from PMax. Lead quality and sales outcome were not visible in the extract. — [Builder Designs case study](https://www.builderdesigns.com/resources/case-study/how-a-home-builder-generated-118-leads-in-30-days-using-performance-max)
- Vendor opinion (not a Google position): PMax launched too early can cannibalise the best Search keywords. — [Graphed, Google Ads for Home Builders](https://www.graphed.com/blog/google-ads-for-home-builders)
- Demand Gen value-based bidding eligibility: Target ROAS / Maximize conversion value need at least 50 conversions with value in the past 35 days in the campaign (10 of them in the past 7 days), or 100 conversions with value in 35 days across all Demand Gen campaigns in the account. Google's path is to start on Target CPA / Maximize conversions while passing values, then switch. — [Google Ads Help, value-based bidding for Demand Gen](https://support.google.com/google-ads/answer/15209611?hl=en)
- Google's Demand Gen / YouTube guidance says Demand Gen needs "your most high-quality business signals" to optimise; Google product staff state that importing later-stage conversions (qualified, converted lead) is what gives the AI the data to return higher-quality leads. — [Google YouTube Demand Gen playbook (PDF)](https://services.google.com/fh/files/misc/spla_yt_demand_gen_playbook.pdf); [Google Ads Decoded podcast S1E5](https://business.google.com/us/accelerate/podcasts/ads-decoded-s1e5/)
- Practitioner talk (Adworld Experience 2025, client A/B tests): lead quality from YouTube in-stream came from page, creative, measurement and structure all encoding the same definition of a valuable lead; leads were judged by eventual payment, not form submission. — [Igor Ivitskiy](https://ivitskiy.com/blog/?p=4962)
- Lead form assets: "More volume" is the default; "More qualified" uses more steps, yields fewer leads with greater interest, and may change cost per lead. — [Google Ads Help, about lead form assets](https://support.google.com/google-ads/answer/9423234?authuser=7)

### Inferences
- For a builder whose Search leads are already good, the sourced evidence supports sequencing: fix measurement (qualified-stage import) first, then test PMax/Demand Gen, with brand exclusions on so the new campaign cannot claim existing brand demand.
- Demand Gen's 50-conversions-in-35-days threshold is on conversions with value in that campaign type; at high-ticket lead volumes this is realistically reachable only on the raw-lead event, which is the event most exposed to junk. That argues for treating Demand Gen/YouTube as remarketing and demand creation measured on qualified leads in the CRM, not as a self-optimising lead source.
- A quiz/configurator already acts as the "qualifying questions" safeguard Google recommends; its answers (budget, plot ownership, timing) can feed the lead score used as conversion value.

### Gaps
- No home-builder-specific benchmark comparing PMax or Demand Gen lead quality with Search was found.
- No verified figure on the share of spam/junk leads from PMax in construction.
- The Builder Designs PMax case could not be read in full, so its lead-to-sale quality is unknown.

## 3. Offline conversion import / Enhanced Conversions for Leads / Data Manager and value-based bidding

### Takeaway
Google's documented route is enhanced conversions for leads (hashed email/phone captured at form submit, then CRM stages uploaded via Data Manager), with one funnel stage chosen for bidding that has a short delay and at least 15 conversions per month, and representative values assigned to each stage. Google's only published uplift numbers are vendor-internal (14% more conversion value from tCPA to tROAS, 2021 data); the 10–15% figure often quoted for enhanced conversions for leads could not be verified in Google's documentation.

### Cited Findings
**How it works and identifiers**
- Enhanced conversions for leads uses user-provided data (e.g. email addresses) to supplement imported offline conversion data. Two steps: (1) configure the Google tag / GTM to capture hashed user-provided data from the lead form on the website; (2) set up an automated import of offline conversion data carrying the same hashed customer data, via Google Ads Data Manager or the API. — [Google Ads Help, about enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840?hl=en); [Google Ads Help, configure the Google tag](https://support.google.com/google-ads/answer/11021502?hl=en-AU)
- Required data: at least one of email, phone or address as user-provided data. GCLID is required if no tag collects user-provided data; even with a tag, Google recommends still sending the GCLID. An Order ID helps control duplicate leads. — [Google Ads Help, guide to upgrading offline conversion imports](https://support.google.com/google-ads/answer/15479486?hl=en)
- Each uploaded conversion event needs a conversion timestamp plus one of: GCLID, user-provided data, or GBRAID/WBRAID; Google recommends adding GBRAID or WBRAID at minimum in all scenarios. — [Google Ads Help, how to upgrade offline imports](https://support.google.com/google-ads/answer/15479791?hl=en)
- For API/manual file uploads, email, phone, first and last name and street address must be SHA-256 hashed after normalisation. — [Google Ads API docs, manage offline conversions](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks?authuser=1)
- Google keeps the GCLID for only 90 days: if the real conversion happens later, upload a different offline event that happens within 90 days. Processing normally takes under 12 hours, up to 72 hours for GBRAID/WBRAID-keyed conversions. — [Google Ads Help, set up offline conversions using GCLID](https://support.google.com/google-ads/answer/7012522?hl=en)
- Google's own example names for imported conversion actions are "lead qualified" and "contract signed". — [Google Ads Help, set up offline conversions using GCLID](https://support.google.com/google-ads/answer/7012522?hl=en)
- Migration: from 15 June 2026, offline conversion import and enhanced conversions for leads uploads are migrated to the Data Manager API and blocked in the Google Ads API. Google describes legacy offline import as lacking the durability features of enhanced conversions for leads. — [Google Ads Help, upgrade offline conversion import](https://support.google.com/google-ads/answer/14274408?hl=en)

**Which stages, what volume, what values**
- Google's lead-gen guide: map each funnel stage to a conversion action and a business value so bidding targets valuable outcomes rather than lead volume; choose a single stage for bid optimisation; that stage should have a relatively short conversion delay and at least 15 monthly conversions (also phrased as at least 15 conversions in the last 30 days at account level). — [Google Ads Help, best practices for generating high-quality leads](https://support.google.com/google-ads/answer/13489421?hl=en)
- Assign a representative value to each stage based on average closed-deal size and stage-to-sale conversion rates; when using average values, multiple conversion actions with different values are needed for value-based bidding to have anything to differentiate. If distinct values cannot be assigned, Google suggests Target CPA on qualified or converted leads. — [Google Ads Help, best practices for generating high-quality leads](https://support.google.com/google-ads/answer/13489421?hl=en); [Google Ads Help, conversion values best practices](https://support.google.com/google-ads/answer/14791574?hl=en)
- Ramp-up: upload values for 3 weeks or 1–2 conversion cycles (whichever is longer) before activating value-based bidding; do not backfill historical value data; the initial tROAS should not be higher than the historical ROAS achieved within the conversion window; test with campaign experiments and judge on value driven, since moving from tCPA to tROAS often reduces conversion count. — [Google Ads Help, value-based bidding best practices](https://support.google.com/google-ads/answer/14792795?hl=en)
- Upload cadence: regularly, ideally daily. — [Google Ads Help, PMax best practices for lead generation](https://support.google.com/google-ads/answer/13775965?hl=en)
- Demand Gen needs 50 conversions with value in 35 days (10 in the last 7) for value-based bidding. — [Google Ads Help, value-based bidding for Demand Gen](https://support.google.com/google-ads/answer/15209611?hl=en)

**Documented uplift**
- Google internal data (March 2021): advertisers who switch from Target CPA to Target ROAS can see 14% more conversion value at a similar ROAS. Vendor-reported, cross-industry, not lead-gen specific. — [Google value-based bidding best practice guide (PDF)](https://services.google.com/fh/files/emails/value_based_bidding_best_practice_guide.pdf)
- Wpromote (Google-published case, self-reported): switching the primary bidding signal to CRM-validated "lead-activated" offline conversions gave −22% cost per sales-qualified lead. — [Think with Google, Wpromote](https://business.google.com/us/think/measurement/wpromote-improve-lead-quality/)
- Enhanced conversions for leads: agency posts attribute a 10–15% average incremental lift to Google's marketing; one agency measured 8–12% of otherwise unattributed leads recovered in an account where click IDs captured about 60% of offline conversions, and notes Google's official documentation for the feature contains no uplift figure. — [LGG Media](https://www.lgg.media/blog/enhanced-conversions-for-leads/); [Abdullah Rajpot blog](https://abdullahrajpot.com/blog/enhanced-conversions-for-leads/)
- For comparison, enhanced conversions for web (not leads) are commonly cited at a median of about 5% more conversions on Search and about 17% on YouTube, attributed to Google. — [Morshed, enhanced conversions glossary (2026)](https://www.morshedpp.com/glossary/enhanced-conversions)

**EU / Poland consent**
- `ad_user_data` consent is required for measurement use cases including enhanced conversions and tag-based conversion tracking; `ad_user_data` and `ad_personalization` must both be granted for personalised advertising (remarketing, Customer Match). When `ad_user_data` is denied, click-ID keyed conversion export for bidding is limited. — [Google Ads Help, updates to consent mode for EEA traffic](https://support.google.com/google-ads/answer/13695607?hl=en)
- For data uploaded from non-Google sources (enhanced conversions for leads, store sales), advertisers must follow Google's customer data policies; manual uploads require a consent attestation in the UI; the advertiser is responsible for obtaining user consent for any data uploaded to Google. — [Google Ads Help, updates to consent mode for EEA traffic](https://support.google.com/google-ads/answer/13695607?hl=en); [Google Ads Help, set up and manage consent](https://support.google.com/google-ads/answer/13802165)
- Third-party guidance (lower authority): do not send user-provided enhanced conversions data when `ad_user_data` is denied; `ad_personalization` is not a requirement for enhanced conversions. — [CookieScript guide](https://cookie-script.com/guides/enhanced-conversions-and-consent-mode/amp)

### Inferences
- Applied to this business: raw quiz completions are the only event likely to clear 15 per month comfortably; "qualified lead" (sales confirms budget + plot + timing) is the natural bidding stage if it reaches about 15 per month; "meeting/offer" and "contract signed" should be imported as secondary/observation actions with values, because sales are too few and too delayed to bid on directly.
- Because Polish home purchases can close well after 90 days, the contract event will often fall outside the GCLID retention window; the qualified-lead and offer/meeting stages must carry the signal, and hashed email/phone matching (enhanced conversions for leads) is the fallback identifier.
- Proxy value method implied by Google's guidance: stage value = average gross margin per sale × probability that a lead at that stage becomes a sale. Illustration only, with hypothetical rates: if margin per home were 60,000 PLN and 2% of raw leads, 10% of qualified leads and 30% of offer-stage leads close, values would be 1,200 / 6,000 / 18,000 PLN. The rates must come from the company's CRM; they are not sourced.
- The quiz answers allow an immediate lead score (e.g. has plot, budget band, start within 12 months) to be sent as the conversion value at submit time, which is the Search Engine Land "score the lead" alternative for long cycles and avoids waiting for sales feedback.
- In the EEA the consent rate caps how much of this works: leads from users who declined `ad_user_data` cannot be legitimately uploaded with hashed identifiers, so the consent banner's acceptance rate is a direct input to bidding signal volume.

### Gaps
- Could not confirm from Google's own page whether any official uplift figure exists for enhanced conversions for leads; the 10–15% figure is second-hand.
- Exact click-through conversion window options and the precise upload time limit for user-provided-data matching were not retrieved (the "63 days" figure that circulates could not be confirmed).
- No Google source found stating precisely what happens to uploaded conversions when `ad_user_data` was denied (dropped vs unprocessed).
- No home-builder case study with offline conversion import and published before/after numbers was found.
- Current Data Manager UI field mapping and supported CRM connectors were not retrieved.

## 4. Benchmarks: CPL, conversion rate, CPC

### Takeaway
The only large-sample benchmark is LocaliQ/WordStream (US): 2026 edition gives Real Estate at USD 3.22 CPC / 3.70% CVR / USD 102.51 CPL and Home & Home Improvement at USD 8.33 / 8.05% / USD 90.92; these count any tracked conversion as a lead. Builder-specific and Polish figures exist only as agency estimates and vary by an order of magnitude.

### Cited Findings
| Geography | Year / period | Segment | CTR | CPC | CVR | CPL | Source |
|---|---|---|---|---|---|---|---|
| US | Apr 2025–Mar 2026 (2026 edition, ~13,000 campaigns per secondary citation) | Real Estate | 7.61% | USD 3.22 (+27.27% YoY) | 3.70% | USD 102.51 (+2.02% YoY) | [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/); [Simply Digital Marketing](https://simplydigitalmarketing.co/google-ads-benchmarks-by-vertical/) |
| US | Apr 2025–Mar 2026 | Home & Home Improvement | 6.47% | USD 8.33 | 8.05% | USD 90.92 | [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/); [CFM Digital](https://cfmdigital.com/google-ads/2026-google-ads-benchmarks-for-home-service-companies) |
| US | 2025 edition | All industries | — | USD 5.42 per SEL (WordStream's page says USD 5.26; sources conflict) | — | USD 70.11 (vs USD 66.69 in 2024) | [Search Engine Land](https://searchengineland.com/google-ads-costs-keep-rising-but-conversion-rates-improved-in-2025-451167); [WordStream 2025](https://www.wordstream.com/blog/2025-google-ads-benchmarks) |

- The 2026 LocaliQ report states that overall average cost per lead fell for the first time in five years. — [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/)
- Builder Funnel (US, 2026): the home improvement average of about USD 8.33 per click and about USD 91 per lead counts any tracked conversion as a lead; remodeling and custom-home leads usually cost more. — [Builder Funnel](https://info.builderfunnel.com/google-ads-work-for-contractors)
- US home-builder CPL estimates from agencies (no methodology, undated or 2025–2026): USD 40–150 for well-optimised builder campaigns — [Lasso](https://lasso-up.com/google-ads-home-builder-marketing-a-blueprint-for-more-qualified-leads/); USD 100–300 for qualified custom-home leads — [Codestro](https://codestro.com/industry/home-builders/ppc/); USD 400–1,200 per qualified lead — [Progression Agency](https://progressionagency.com/marketing-for-home-builders). Single case: USD 454 falling to USD 239 for a Tennessee custom builder — [Creekside](https://creeksidemarketingpros.com/case-study-digital-marketing/urcovered-construction/)
- UK prefab-adjacent (garden rooms, agency-reported, period and lead definition unclear): CPL from GBP 1,785 to GBP 26. — [GLO, SMART Modular Buildings](https://generateleads.online/projects/smart-modular-buildings/)
- Poland (agency blogs, 2025–2026, low reliability): real estate CPC 5–10 PLN, average about 6.34 PLN (attributed to Adbenchly) — [PartnerLab](https://partnerlab.pl/koszt-google-ads-stawki-cpc/); renovation and construction services 2–6 PLN per click — [Graften](https://marketing.graften.com/ile-kosztuje-google-ads/); all-industry search average CPC 3.05 PLN and CPA 82.43 PLN (Adbenchly, via PartnerLab) — [PartnerLab](https://partnerlab.pl/koszt-google-ads-stawki-cpc/); median search CPL 86.46 PLN across one agency's own client portfolio — [PremiumAds 2026](https://premiumads.pl/premiumblog/ile-kosztuje-reklama-w-google-benchmark-dla-polskiego-rynku-2026/); worked example of about 136 PLN per lead at 4 PLN CPC and 3% page conversion — [Velads](https://velads.pl/blog/ile-kosztuje-reklama-w-google-ads/)

### Inferences
- The spread between "any conversion" CPL (about USD 90–100) and "qualified lead" CPL (USD 100–1,200 across agency estimates) is itself the relevant benchmark message: a high-ticket builder should expect qualified-lead costs several times the industry CPL, and should compare itself on cost per qualified lead and cost per contract.
- US real estate shows low CPC with low conversion rate, while home improvement shows high CPC with high conversion rate; a modular home seller (product purchase with long consideration) is likely closer to the real-estate pattern than to urgent home services.
- Polish CPCs for construction/real estate quoted at 2–10 PLN are roughly a quarter to a half of the US dollar figures in nominal terms; they are agency estimates and should be treated as orientation only.

### Gaps
- No benchmark specific to modular/prefab homes in any country.
- No audited Polish or EU benchmark for construction or new-home lead costs; only agency blogs.
- LocaliQ sub-category rows (e.g. construction/contractors within Home & Home Improvement) could not be retrieved.
- 2025-edition LocaliQ rows for Real Estate and Home Improvement could not be confirmed.

## 5. Landing page practice

### Takeaway
Builder-marketing specialists recommend showing a starting price or range, floor plans and sizes on the landing page because it both sells and filters; and they favour slightly longer or multi-step forms that collect qualification data over two-field forms. No independent study quantifying form length against downstream close rate was found.

### Cited Findings
- Do You Convert: a builder landing page has two jobs, to market the homes and to further qualify visitors, done by including pricing, floor-plan information, number of bedrooms and home size. Leads from the main website tend to be higher quality than landing-page leads, which are often earlier in the journey. — [Do You Convert](https://www.doyouconvert.com/blog/landing-pages-for-home-builders-how-to-get-started/)
- Building Optimal: state a starting price or typical range for recent homes; "Builders hate this. Clients love it, and the ones with half the budget stop calling." — [Building Optimal](https://www.buildingoptimal.com/articles/home-builder-leads)
- Propellant Media: a five-field form (name, phone, email, floor plan of interest, move-in timeline) balances volume and quality better than a two-field form the sales team cannot qualify. — [Propellant Media](https://propellant.media/landing-page-cro-home-builders/)
- Lasso: "if traffic isn't converting, the page is the problem — not the budget." — [Lasso](https://lasso-up.com/google-ads-home-builder-marketing-a-blueprint-for-more-qualified-leads/)
- Search Engine Land (2025): where a single-step form does not deliver quality leads, try multi-step forms that gather detail progressively, and A/B test multi-step against single-step. — [SEL, optimise PPC forms and follow-ups for lead gen in 2025](https://searchengineland.com/how-to-optimize-ppc-forms-and-follow-ups-for-lead-gen-in-2025-450934)
- Google: add qualifying questions, reCAPTCHA and server-side validation to forms to improve lead quality. — [Google Ads Help, PMax best practices for lead generation](https://support.google.com/google-ads/answer/13775965?hl=en)
- Google lead form assets: "More qualified" adds steps and yields fewer, more interested leads; "More volume" (default) the reverse. — [Google Ads Help, about lead form assets](https://support.google.com/google-ads/answer/9423234?authuser=7)

### Inferences
- A quiz/configurator is already the multi-step, qualifying form that these sources recommend; the open question for this business is not form length but whether the price is visible before the quiz and whether quiz answers reach the CRM and Google as lead values.
- Because enhanced conversions for leads needs email/phone captured by the tag at submit, the quiz's final step must expose those fields to the Google tag (and only fire after consent).
- Native Google lead form assets bypass the configurator and its qualification; for a business whose problem is cost per qualified lead rather than lead count, the sourced evidence favours sending traffic to the quiz, or using "More qualified" if lead forms are tested at all.

### Gaps
- No sourced data on call tracking for home builders, nor on the share of builder leads arriving by phone.
- No quantified study of showing price vs hiding price on builder landing pages (only practitioner opinion).
- No quantified multi-step vs single-step data tied to sales outcomes.
- Nothing from Builder Funnel, Blue Tangerine, Meredith Communications, Group Two, Zonda or NAHB on these points surfaced in search.

## 6. Location targeting for a nationwide builder with one factory

### Takeaway
Google recommends the default "Presence or interest" setting and reports a small conversion lift from it, but independent analysis shows cost per conversion can differ fivefold between regions, which supports reviewing and reallocating by region. No source addresses the nationwide-delivery-from-one-factory case directly.

### Cited Findings
- Google internal analysis: advertisers in Travel, Real Estate and Education who switched from "Presence" to "Presence or Interest" saw +5% more conversions on Search campaigns. Vendor data, counts conversions rather than qualified leads. — [Google Ads Help, about advanced location options](https://support.google.com/google-ads/answer/1722038?hl=en)
- Interest-only targeting is no longer available for Search, Display and Shopping; exclusions default to presence. — [Google Ads Help, about advanced location options](https://support.google.com/google-ads/answer/1722038?hl=en)
- Search Engine Land: regional performance differences often require reallocating or removing spend from certain regions; in the analysis cited, best and worst US states differed five times in cost per conversion. — [SEL, location targeting in Google Ads](https://searchengineland.com/location-targeting-google-ads-balancing-automation-control-437739)
- Regional home builder case: adding city and state location insertion to responsive search ad copy raised conversion rate by 33% (agency-reported). — [Digital Third Coast](https://www.digitalthirdcoast.com/our-work/case-studies/b2c-homebuilder-brand-campaign-performance)

### Inferences
- For Poland-wide delivery, "Presence or interest" on a Poland target will also reach people abroad searching about Poland (for example the Polish diaspora planning to build at home). Whether those are good leads is an empirical question the CRM can answer; they are not automatically junk for this product.
- Transport and assembly cost rise with distance from the factory, so margin per sale differs by voivodeship; this can be reflected in conversion values by region rather than in separate campaigns, which would split already thin conversion volume.
- Location insertion in headlines ("dom modułowy z montażem w {województwo}") is a low-cost test supported by the one sourced builder case.

### Gaps
- No source on nationwide vs region-segmented campaign structure for lead gen, nor on bid-adjustment sizes.
- No Polish regional CPC or CPL data.

## 7. Search ad copy patterns

### Takeaway
Very little sourced, concrete ad copy for home builders was found; the only quantified pattern is location insertion (+33% conversion rate in one agency case). Price-in-headline, guarantee, timeline and financing claims are supported indirectly by the landing-page pricing guidance, not by ad-level test data.

### Cited Findings
- Location insertion (city and state) in responsive search ads raised conversion rate by 33% for a regional US home builder (agency-reported). — [Digital Third Coast](https://www.digitalthirdcoast.com/our-work/case-studies/b2c-homebuilder-brand-campaign-performance)
- Keyword phrasing used as high-intent examples for builders: "custom home builder", "build on my lot". — [Graphed](https://www.graphed.com/blog/google-ads-for-home-builders)
- Stating a starting price filters out under-budget prospects before they enquire (landing-page guidance, applicable by extension to ads). — [Building Optimal](https://www.buildingoptimal.com/articles/home-builder-leads); [Do You Convert](https://www.doyouconvert.com/blog/landing-pages-for-home-builders-how-to-get-started/)
- A contractor-community post argues that one small ad change can keep tire-kickers away and improve lead quality (content not retrievable; title only). — [Skool 4contractors](https://www.skool.com/4contractors/how-one-small-google-ads-change-can-keep-tire-kickers-away-and-improve-lead-quality)

### Inferences
- With pay-per-click, a price in the headline ("Domy modułowe od X zł", "70 m² od X zł pod klucz") works as a pre-click filter: under-budget searchers self-select out before the click is paid for. This follows from the landing-page price guidance; it is not ad-test evidence.
- Message match by theme: price ad groups lead with the starting price and what it includes; size/model ad groups lead with the area and model name; producer ad groups lead with factory, guarantee and build time. These are structural suggestions, not sourced examples.
- Fixed-catalogue sellers can make claims custom builders cannot (fixed price, fixed timeline, six ready models); these are the differentiators most likely to belong in headlines, subject to testing.

### Gaps
- No sourced ad copy examples for modular, prefab or ADU builders were found, in English or Polish.
- No test data on price-in-headline, guarantee, timeline or financing claims for home builders.
- The suggested specialist sources (Do You Convert, Builder Funnel, Blue Tangerine, Meredith Communications, Group Two, Zonda, NAHB) returned no ad-copy material in search.
