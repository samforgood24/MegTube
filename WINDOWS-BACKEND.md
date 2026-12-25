# MegTube Windows Studio backend source

The source archive in this repository contains the Windows backend, MCP server, light Studio interface, and Companion 8.0.18. It contains 130 files, including 55 Python source files (one empty package initializer added for distribution). It is source code, not a compiled installer. The folder structure is preserved inside the archive. Original code is MIT licensed; see LICENSE inside the archive.

## Windows setup
1. Install Python 3.12 and Git from their official sources. Clone or download this repository.
2. In a terminal at the repository root, run `py -3.12 start_windows_studio.py unpack`. The launcher verifies the archive SHA-256 before extracting. It refuses to overwrite an existing WindowsStudio directory.
3. Run `py -3.12 -m venv .venv`, then `.venv\Scripts\python -m pip install -r WindowsStudio\requirements.txt`. These are the existing application dependency pins plus dependencies directly imported by the source; a fresh full dependency installation has not been verified. Resolve platform-specific wheel availability before use.
4. Install FFmpeg/FFprobe on PATH.
5. Run `.venv\Scripts\python start_windows_studio.py bridge`, then open http://127.0.0.1:8765/web. For the native desktop shell use `desktop` instead of `bridge`; for stdio MCP use `mcp`. Stop another local bridge first if port 8765 is occupied.
6. Load WindowsStudio/extension as an unpacked Chrome extension. Generate a local pairing code through Connect Flow and pair in Companion. Do not enable automatic submission until you have checked the queue and your provider budget.

## Optional engines and private configuration
Configure your own provider keys in Studio Preferences. Google sign-in is optional; see WindowsStudio/CONFIGURATION-EXAMPLE.md. Faster Whisper and Qwen/Piper voices require their own separately obtained weights or executables; optional Qwen requirements are separated. Remotion/HyperFrames require their own Node tooling. No Python environments, Node modules, browser profiles, model weights, keys, account databases, OAuth tokens, output media, runtime logs, redemption codes, or existing projects are distributed. The included archive manifest lists every published path.

The optional production.py/local-writer workflow still needs its separate writer files and FFmpeg layout; it is not provisioned by this archive. No universal language, GPU or fully offline capability is promised. Sample stock/video templates are omitted.

## Validation and limits
All Python sources parsed successfully. An isolated source-only bridge on port 8766 returned HTTP 200 for health, Studio HTML, runtime JavaScript, and a workflow guide; it returned HTTP 403 for an untrusted Origin. It used the developer machine's existing dependencies and fresh runtime state, not a fresh pip installation. No provider credentials were used, no Flow generation was submitted, and no full video render or GUI test was performed. This release makes the backend source available; it does not establish that every optional production feature works on a clean machine.

## Security and contribution
Keep the server on loopback. Do not expose the development bridge to the Internet. Never upload config/, cache/, output/, Production/, local models, credentials or browser profiles. Review changes through pull requests. Report security issues without posting tokens, private media or credentials.
