# TokenStack

An English-to-Hindi SRT translation evaluation and LLM comparison dashboard. Built to assess subtitle quality for Interactive Learning Modules and estimate translation-unit costs.

- **SRT evaluation:** original seven evaluated variants, recorded suitability scores, capability dimensions, cue character counts, original subtitle excerpts and qualitative review.
- **Translation costs:** original April 2026 cost comparison (30-minute SRT, 13,000 input and 15,500 output tokens, ₹94.88/USD), plus an editable INR estimator using the existing 9 December model-price snapshot. Historical costs are not current prices. Token counts and duration are independent assumptions.
- **Model comparison:** sortable, searchable general benchmark registry, side-by-side comparison, performance charts and CSV export. General intelligence scores are not translation suitability scores.
- **Ollama:** two local candidates, package sizes, run commands and hosted reference benchmarks. These candidates have not been evaluated on the original SRT task.

[Launch TokenStack](https://arkadeeptaroy.github.io/TokenStack/)

## Development

No backend or build process. Serve the static files:

```sh
python3 -m http.server 8000
node --test tests/*.test.cjs
```

`translation.js` preserves the recorded evaluation and historical costing assumptions and provides the SRT cost formula. `data.js` is the existing dated general model snapshot, not a live data feed; model rows retain links to their original references. `model-utils.js` contains general comparison utilities.

All rights reserved; see [LICENSE](LICENSE).
