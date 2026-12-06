# ocean-container-iso6346

Zero-dependency **ISO 6346** ocean container number validator (JavaScript / TypeScript) + BIC carrier & leasing prefix reference table.

Maintained by **[Lines Tracking](https://www.linestracking.com)** — free ocean-freight lookup tool, sailing schedules, and browser extension.

## What Is ISO 6346?

Every standard intermodal shipping container uses an **11-character** identifier:

| Segment | Length | Example (`CSQU3054383`) | Meaning |
| --- | --- | --- | --- |
| Owner code | 3 letters | `CSQ` | Registered BIC owner code |
| Category | 1 letter | `U` | `U` = freight container, `J` = detachable equipment, `Z` = trailer/chassis |
| Serial number | 6 digits | `305438` | Assigned by the equipment owner |
| Check digit | 1 digit | `3` | Modulo-11 weighted check digit to detect typos |

## Usage

```js
import {
  computeCheckDigit,
  isValidContainerNumber,
  identifyPrefix,
} from "./index.js";

computeCheckDigit("CSQU305438");      // 3
isValidContainerNumber("CSQU3054383"); // true
isValidContainerNumber("CSQU3054380"); // false

identifyPrefix("MSKU1234567"); // { kind: "carrier", name: "Maersk", prefix: "MSKU" }
identifyPrefix("TCKU1234567"); // { kind: "lessor", name: "Textainer", prefix: "TCKU" }
```

## Common Carrier & Leasing Prefixes (`prefixes.json`)

### Major Ocean Carriers
| Carrier | Common Prefixes |
| --- | --- |
| MSC | `MSCU`, `MEDU`, `MSMU` |
| Maersk | `MSKU`, `MRKU`, `MAEU` |
| CMA CGM | `CMAU`, `CGMU`, `ECMU` |
| COSCO | `COSU`, `CBHU`, `CSNU` |
| Hapag-Lloyd | `HLXU`, `HLCU`, `HLBU` |
| ONE | `ONEU`, `NYKU`, `KKFU` |
| Evergreen | `EGHU`, `EISU`, `EMCU` |
| HMM | `HDMU` |
| OOCL | `OOLU` |
| ZIM | `ZIMU` |

### Major Container Lessors (Leased Boxes)
Leased container prefixes identify the **equipment lessor**, not the operating ocean carrier:

| Lessor | Common Prefixes |
| --- | --- |
| Textainer | `TCKU`, `TGHU`, `TCLU`, `TEMU` |
| Triton | `TRHU`, `TTNU`, `TRLU`, `TLLU` |
| CAI | `CAIU`, `CAXU` |
| Florens | `FBIU`, `FCIU`, `FSCU` |

## Online Lookup & Ocean Data

- **Carrier & tracking number lookup**: [Lines Tracking](https://www.linestracking.com/tracking) — paste a container, bill of lading, or booking number to identify the carrier and open its official tracking page (cargo status stays on the carrier's official website).
- **Public sailing schedules & vessel schedules**: [linestracking.com/schedules](https://www.linestracking.com/schedules)
- **Browser extension (Chrome)**: [Lines Tracking – Container Tracking](https://chromewebstore.google.com/detail/lines-tracking-container/dpaehgkhkmhaicgipfiahnipgdkdjhna)

## License

MIT
