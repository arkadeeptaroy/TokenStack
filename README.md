# TokenStack

**LLM intelligence. Inference analytics. Token economics.**

TokenStack is an independent, browser-based analytics dashboard for evaluating the LLM ecosystem across hosted APIs and local Ollama deployments. Benchmark intelligence, inspect inference trade-offs, model token expenditure and shortlist models for your workload.

[Launch TokenStack](https://arkadeeptaroy.github.io/TokenStack/)

## Use the dashboard

- Search and filter by model, provider, deployment and weight availability.
- Sort the leaderboard or switch the performance chart metric.
- Select up to four models for side-by-side comparison.
- Estimate monthly API costs from request and token counts.
- Inspect downloadable Ollama models and copy their run commands.
- Export the current filtered view as CSV.

No backend, API key or build process is needed. Open `index.html` or serve the repository:

```sh
python3 -m http.server 8000
```

## Data

Researched **9 December 2026**. `data.js` is an explicitly dated snapshot of public data, not a live feed. The hosted models are curated from [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models); each row links to its original model detail. Prices are uncached USD per million tokens. Benchmark task cost and time are suite-specific averages, not ordinary chat cost or latency. Scores are published v5-series snapshots, with potentially different minor revisions and effort settings. Check linked sources for updated values.

Local candidates: [Qwen4 35B A3B](https://registry.ollama.com/library/qwen4) and [Qwen3.8 27B](https://ollama.com/library/qwen3.8). Selected from reviewed downloadable workstation-sized options, not an exhaustive ranking. Their AA scores are hosted references (v5.0.2 and v5.0.1 respectively), not benchmarks of quantised local builds. No local throughput, latency or API rate is fabricated; N/A values are intentional. Download size is not RAM requirement.

## Development

`index.html`: accessible dashboard structure; `styles.css`: responsive dark interface; `data.js`: benchmark snapshot; `model-utils.js`: pure filtering, sorting, estimation and export logic; `app.js`: interface and rendering.

Run the data and calculation tests with Node.js:

```sh
node --test tests/model-data.test.cjs
```

Refresh the model records, source URLs and snapshot date in `data.js` when newer comparable results are available. Also update the snapshot date labels in HTML and the methodology documentation.

## Licence

All rights reserved; see [LICENSE](LICENSE).
