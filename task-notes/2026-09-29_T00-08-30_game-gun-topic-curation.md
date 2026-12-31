# Game gun topic curation

Timestamp: 2026-09-29T00:08:30

Request: remove generic gun-calibre topics supported only by game choices and lacking a historical connection through production, experimentation or a design proposal. Keep identifiable fictional weapons in `fiction-*`. Apply the user's broad historical criterion to real land and naval artillery, including conventional rounded metric equivalents.

## Coverage and decisions

Inventoried all 178 registry slugs ending in `-guns`: 101 numeric topics and 77 nonnumeric topics. Four parallel read-only reviews covered the full family; integration and shared commands are serialized. Reviewed current authored contexts, targeted literal transcript passages, registry metadata and applicable normalization rules. The initial usage report had 29,978 topics, 2,176 videos, 29,930 used topics, 48 unused topics, zero unregistered topics, 237 advisory similarity candidates, zero normalization blockers and zero review findings. The companion normalization-review report contained only its header.

### Reviewed mapping and deletion inventory

All four old topics occur once in segment topic arrays and zero times in video topic arrays. None has a curated summary or further-reading link. The two exact barrel-length records have misleading aliases which will not be transferred to the generic bore families.

| Old slug | Destination and title | Action | Authored source and segment | Evidence and policy |
| --- | --- | --- | --- | --- |
| `12-4-inch-guns` | None | Remove topic reference and registry record | `src/derived/video-segments/2023-09-25_T18-00-10_a-ultimate-admiral-dreadnoughts-campaign-building-a-battle-cruiser-navy-part-7_NCcJVr0KKSA.json`, `range-speed-and-armor-in-battlecruiser-duel` | UAD battle, 39:02-49:12; literal TXT names the eight 12.4-inch guns at 37:35, their range at 39:02 and the calibre again at 43:40. No historical referent established after scoped research. Add exact review guards for the singular and plural input. |
| `13-9-inch-guns` | None | Remove topic reference and registry record | `src/derived/video-segments/2024-02-12_T19-00-32_check-campaign-7-uad-has-updated-and-to-learn-it-s-new-ways-i-started-another-british-campaign_uMRfX6SDteo.json`, `russian-battleship-overwhelmed-by-cruisers` | UAD battle, 10:20-16:09; literal TXT gives the 13.9-inch battery at 12:49 and identifies Russia within the campaign at 14:41. No historical bore family established. Add exact review guards for the singular and plural input. |
| `18-inch-42-calibre-guns` | `18-inch-guns`, 18-inch Guns | Consolidate and remove obsolete record | `src/derived/video-segments/2023-02-28_T19-00-01_uad-18in-gun-agincourt-and-other-ideas_1QrqXAlsQLs.json`, `eighteen-inch-agincourt-armour-scaling` | TXT 1:27:12-1:27:27 selects a hypothetical barrel length in the game. Destination is already in this array, so remove the old member. Retarget qualified creation inputs directly; remove obsolete display rule. |
| `18-1-inch-46-calibre-guns` | `18-1-inch-guns`, 18.1-inch Guns | Consolidate and remove obsolete record | Same Agincourt shard, `reconstructing-yamato-for-comparison` | TXT 2:21:16-2:21:28 identifies Japanese 18.1-inch guns and selects a 46-calibre barrel in the game. Replace the old member with the existing generic registry topic. Retarget qualified creation inputs directly; remove obsolete display rule. |

The existing bare `42-calibre-guns` and `46-calibre-guns` creation rules incorrectly infer a bore from barrel length alone. Convert them to self-review rules requiring a weapon context. Do not map them globally to an 18-inch family. Public prose, transcript measurements, segment identities and other topics remain as authored.

The deletion decision is a bounded taxonomy judgment about positively identified game contexts with no supported historical referent, not a claim to have proved that no historical object ever had a similar dimension. New documentary evidence can justify reconsideration through the review rules.

### Historical checks that prevent mistaken deletion

| Retained topic | Historical basis |
| --- | --- |
| `2-inch-guns` | The contemporary US National Military and Naval Museum inventory records an English 2-inch gun and a Bruff experimental gun, printed pp. 50-51. All four current segment references are game contexts. |
| `3-4-inch-guns` | NHHC's UC-97 history lists a 3.4-inch gun; the contemporary museum inventory also records actual and experimental 3.4-inch weapons. Both current segment references are game contexts. |
| `4-1-inch-guns`, `5-1-inch-guns`, `5-3-inch-guns`, `6-5-inch-guns`, `8-3-inch-guns`, `9-4-inch-guns` | Established 105, 130, 135, 164.7, 210 and 240 mm families respectively. Current contexts include actual ship batteries, a proposal and counterfactual applications of real calibres. |
| `9-5-inch-guns` | A contemporary congressional report discusses the Whitworth 9.5-inch gun and experimental performance. Its authored counterfactual treaty context does not invalidate the real calibre. |
| `12-2-inch-guns` | Japanese B-64/B-65 310 mm design proposal. |
| `12-5-inch-guns` | British rifled muzzle-loading service guns. |
| `12-6-inch-guns` | Italian 320 mm service guns. |
| `13-4-inch-guns` | French 340 mm service guns. |
| `13-8-inch-guns` | Historical 350 mm naval weapons and proposals; established normalization maps 35 cm/350 mm to this family. |
| `14-2-inch-guns` | Retained conservatively as the rounded equivalent of nominal 36 cm. MoMA holds Hugo van Werden's 1867 photograph of Krupp's 36 cm 1000-pounder coastal gun. Other period descriptions disagree over exact bore, so this establishes a nominal historical connection, not an exact 14.2-inch measurement or an identification of the game's French battery. |
| `15-5-inch-guns` | Alfred Watkins measured Roaring Meg's tapered bore as 15.5 inches at the mouth and 14.25 inches at the base. His 1919 paper also records its 1646 casting. This land-artillery connection meets the user's broad criterion; it does not identify the game's gun as a historical naval system. |
| `16-5-inch-guns` | German 420 mm L20/H41 proposals and British studies. |
| `16-25-inch-guns` | Actual weapons aboard Benbow, Victoria and Sans Pareil. |
| `17-inch-guns` | Italia's 431/27 mm battery, documented by the Italian Navy. |
| `18-9-inch-guns` | H42's 480 mm paper proposal is explicitly identified in both authored references. |
| `19-inch-guns` | The US Naval Technical Mission to Japan's O-45(N) report records Japanese experimental 19-inch/45 guns, figures 1-3, printed pp. 10-11. The sole authored topic use is in a game. |
| `20-inch-guns` | Produced Rodman weapons and historical naval proposals. |
| `21-inch-guns` | German experimental 53 cm/52 Geraet 36, documented with contemporary projectile drawing and archival references DEFE 15/247 and RH 8/3798K. |
| `22-inch-guns` | Transcript identifies Vickers/Armstrong studies; Fisher's 1919 Records independently mentions Eardley-Wilmot's 22-inch proposal. |
| `24-inch-guns` | Hudson Maxim's historical 24-inch torpedo-gun proposal, described in his 1909 article and listed in a US official report as not recommended. |

The other 72 numeric topics have clear historical identities in the corpus: conventional naval bore families, named service gun/barrel combinations, pounder families and metric artillery. Examples include Caldwell's 3-inch/23 and 4-inch/50 guns; 15-inch Dahlgrens; historical 20-, 36-, 40-, 48-, 64- and 110-pounders; the Type 1945 destroyer's proposed 55 mm battery; French 65 mm guns; Soviet 180 mm guns; and Redoutable's 240/274 mm design history.

The two explicitly fictional `-guns` names, `fiction-halo-mac-guns` and `fiction-wave-motion-guns`, already have the correct namespace. No additional unprefixed name identifies an exclusively fictional weapon. Generic gauss, electromagnetic, electrothermal-chemical and light-gas gun topics concern real engineering concepts and remain valid.

### Sources and rejected false positives

- [US National Military and Naval Museum inventory](https://www.govinfo.gov/content/pkg/SERIALSET-02812_00_00-436-2084-0000/pdf/SERIALSET-02812_00_00-436-2084-0000.pdf), printed pp. 50-51: 2-inch and 3.4-inch weapons.
- [NHHC DANFS, UC-97](https://www.history.navy.mil/research/histories/ship-histories/danfs/u/uc-97.html): 3.4-inch armament.
- [MoMA, Hugo van Werden's 1867 Krupp photograph](https://www.moma.org/collection/works/176892): nominal 36 cm coastal gun.
- [Alfred Watkins, Roaring Meg, Woolhope Transactions 1918-20](https://www.woolhopeclub.org.uk/system/files/documents/transaction/woolhope-club-1918-20.pdf), printed pp. 172-174: physical bore measurements and contemporary siege correspondence.
- [USNTMJ O-45(N), Japanese Naval Guns and Mounts, February 1946](https://www.fischer-tropsch.org/primary_documents/gvt_reports/USNAVY/USNTMJ%20Reports/USNTMJ-200F-0384-0445%20Report%20O-45%20N.pdf): experimental 19-inch/45 guns; introduction identifies Yamato/Musashi weapons as 18-inch/45, rather than the game's 46-calibre selection.
- [Italian Navy, Italia](https://www.marina.difesa.it/noi-siamo-la-marina/pilastro-operativo/mezzi/mezzi-storici/Pagine/EFGHI/italia.aspx): 431/27 mm battery.
- [US Army, Rodman Gun](https://www.army.mil/article/220158/ria_self_guided_tour_the_rodman_gun): actual 20-inch weapons.
- [Geraet 36 archival drawing and references](https://navweaps.com/Weapons/WNGER_21-52_gerat36.php): evidence for a historical 21-inch experiment.
- [Fisher, Records (1919), chapter XIII](https://www.gutenberg.org/cache/epub/69497/pg69497-images.html): 20- and 22-inch proposals.
- [Hudson Maxim, The Naval Battle of the Future (1909)](https://paperspast.natlib.govt.nz/periodicals/NZGRAP19090908.2.61) and [US official appendix](https://www.govinfo.gov/content/pkg/SERIALSET-03725_00_00-019-0021-0000/pdf/SERIALSET-03725_00_00-019-0021-0000.pdf): 24-inch proposal.
- [US Army TM 9-1985-3](https://www.ibiblio.org/hyperwar/USA/ref/TM/pdfs/TM9-1985-3-German.pdf), printed p. 529, uses 35.3 cm projectile nomenclature. [Picatinny Arsenal PATR-2510](https://www.bulletpicker.com/pdf/PATR-2510.pdf), printed Ger258, distinguishes the 355 mm Howitzer M1 bore from its 35.3 cm ammunition. A projectile label does not establish a separate 13.9-inch bore family. PATR-2510 also gives an erroneous 12.397-inch conversion alongside 310 mm; 310 mm is about 12.205 inches and cannot establish a 12.4-inch family.

Other rejected search hits confused barrel length with bore, combined a quantity with a calibre (twelve 4-inch guns), misreported Borodino's 12-inch battery as 12.4 inches, or converted French 340 mm incorrectly to 13.9 inches. These do not provide a sound basis to retain the game-only topics. Some large primary PDFs were available through indexed text only; no visual inspection of unavailable pages is claimed.

## Validation

Applied the reviewed changes to three authored shards, the topic registry and normalization policy. Exactly four segment topic arrays changed. Removed four registry records, added five primary-source reading links to retained borderline topics, added six exact policy rows, revised eight creation rows and removed two obsolete display rows. No new registry topic was needed, so `sync:video-topics` was not run.

Validation completed:

- Parsed all 2,176 authored shards and the registry. No retired references, unregistered references or duplicate topic-array entries remain.
- Compared the three changed shards against their pre-write snapshots: only the four reviewed topic arrays changed. Public prose, evidence, segment identities and ordering are unchanged.
- Compared registry records against the pre-write snapshot: exactly four removed records and five `furtherReading` additions; all other records and metadata are unchanged.
- An independent read-only review found no actionable scope, semantic or policy issues. Qualified legacy inputs resolve directly without mapping chains; bare barrel-length inputs require review.
- `C:\Program Files\nodejs\npm.cmd run report:video-topic-usage` passed and regenerated both reports: 29,974 topics, 2,176 videos, 29,926 used topics, 48 valid unused topics, zero unregistered topics, 237 advisory similarity candidates, zero normalization blockers and zero review findings. All four retired topics are absent from the usage report; both retained canonical destinations are present. The companion review report contains only its header.
- `C:\Program Files\nodejs\npm.cmd run audit:topic-normalization` passed: zero blockers and zero review findings.
- `C:\Program Files\nodejs\npm.cmd run check:video-topics` passed: registry current, 29,926 used and 29,974 stored.

The selected-family review is complete, with the nominal-bore qualification for 14.2 inches recorded above. The 48 valid unused registry topics are retained. Unrelated advisory similarity candidates are outside this request. Archive generation and site building were not run; the repository owner can run `npm run generate:site-data` during integration.
