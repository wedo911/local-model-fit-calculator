# Local Model Fit Calculator

Check whether a local LLM (GGUF) fits your GPU VRAM and RAM before you download it.

- **Live tool:** https://wedo911.github.io/local-model-fit-calculator/
- **Languages:** English (default), العربية, 简体中文
- Enter your own device (name, VRAM, RAM), pick a real model with its actual file size, or add future models manually — custom models are saved in your browser and can be exported/imported as JSON.
- Verdicts: fits comfortably, fits tightly, or needs RAM offload (and how much).

Real model file sizes were taken from their Hugging Face repositories; each model row links to its source. Estimates include KV cache for the chosen context length plus a reserve, and are meant for quick screening before downloading.

## Run locally

Open `index.html` in any browser — it is a single self-contained file with no build step.

## Author

Waled Bajaman — X: [@waleedbajaman](https://x.com/waleedbajaman) · GitHub: [@wedo911](https://github.com/wedo911)
