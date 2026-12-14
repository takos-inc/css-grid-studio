# CSS Grid Studio (Takosumi / Takoform Edge)

Visual CSS Grid layout generator with interactive click-and-drag region drawing, editable column/row track sizing, curated presets, and instant CSS Grid & Tailwind CSS code export.

This repository packages an enhanced static web application based on the MIT-licensed upstream [sdras/cssgridgenerator](https://github.com/sdras/cssgridgenerator) by Sarah Drasner for one-click deployment on **Takosumi** and **Takoform Edge** using a **static-only `WorkerVersion`** (`handlers = []`, zero Worker code bundles, zero runtime CDN calls).

## Upstream Attribution & License

- **Upstream project**: [sdras/cssgridgenerator](https://github.com/sdras/cssgridgenerator)
- **Upstream author**: Sarah Drasner
- **License**: `MIT` (see the `LICENSE` file in this repository)

## Features

- Interactive grid canvas: click and drag across cells to draw named grid areas
- Editable column/row counts, custom CSS track units (`1fr`, `240px`, `minmax(...)`, `auto`), and pixel gaps
- Curated presets: Bento Dashboard, Holy Grail, Editorial Magazine, SaaS Workspace, Photo Gallery
- Live code generator with one-click copy for **CSS Grid**, **Tailwind CSS**, and **Standalone HTML**
- 100% client-side static bundle with zero external CDN requests

## Deployment Architecture

The OpenTofu module under [`deploy/takoform-edge-v1/`](deploy/takoform-edge-v1/) provisions a pure static-asset Edge Worker using `registry.opentofu.org/takos-inc/edge` (`v1.0.1`):

- `edge_module_worker.app`
- `edge_static_asset_bundle.assets` (immutable `StaticAssetBundle/1.0.0` pinned by Git commit SHA and SHA-256 digest)
- `edge_worker_version.app` (`handlers = []`, `run_worker_first = false`, `not_found_handling = "single_page_application"`, zero Worker scripts)
- `edge_worker_deployment.app` (`weight = 10000`)
- `edge_worker_endpoint.app`

## Validation

```sh
cd deploy/takoform-edge-v1
tofu init -backend=false
tofu validate
```
