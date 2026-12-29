# Local Model Fit Calculator

**Before you download a 20GB local model, check if it actually fits your GPU.**

Enter your VRAM + RAM (or Apple Silicon unified memory), pick from 23 real GGUF models with actual file sizes from Hugging Face, or add your own.

👉 **Live tool:** https://wedo911.github.io/local-model-fit-calculator/

## What it tells you

- **Verdict:** fits comfortably, fits tightly, or needs RAM offload — and how much
- **Estimated speed** in tokens/sec, with the basis shown, degrading with offload
- **Best quantization** recommendation for your hardware and context length
- **Side-by-side comparison** of two models on the same device
- **Shareable links** that carry the full setup, plus a 1200×630 share-card image
- **Apple Silicon** unified-memory mode with M-series presets, and MoE models sized by active parameters
- **Custom devices and models**, saved in your browser, exportable/importable as JSON

Model file sizes are real bytes from their Hugging Face repositories; each row links to its source. The list is refreshed weekly from trending GGUF models. Estimates include KV cache for the chosen context length plus a reserve, and are meant for quick screening before downloading.

## Languages

English (default) · العربية · 简体中文

## Run locally

Open `index.html` in any browser — it is a single self-contained file with no build step.

## Author

Waled Bajaman — X: [@waleedbajaman](https://x.com/waleedbajaman) · GitHub: [@wedo911](https://github.com/wedo911)
