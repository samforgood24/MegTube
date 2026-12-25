# MegTube Studio source release

This release publishes the light-themed browser Studio interface, not the complete Windows backend.

## Run locally
Serve this folder with Python 3: `python -m http.server 8080 --bind 127.0.0.1`, then open http://127.0.0.1:8080/. Do not open index.html as a file URL.

The interface expects the separate paired local MegTube bridge at 127.0.0.1:8765 for project discovery, account integration and production operations. Without that backend, those operations will fail; this source release is not a standalone video-generation system. No provider API keys or accounts are included.

## Scope and license
Original interface code is MIT licensed; MegTube names and logos remain trademarks and do not imply endorsement of forks. No third-party fonts, model weights, bundled runtimes, customer projects, databases, media exports, credentials or redemption codes are included. Use system fonts.

## Contributions and security
Open an issue or pull request with reproducible steps. Never commit credentials or private media. No automated full production test or compatibility guarantee is claimed. Production requires separately configured providers and may incur charges.

Sample video and stock-image templates are omitted from this source release. Sample insertion requires your own media and is not verified here. The bundled step guides document the separate full production workflow.
