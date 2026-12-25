---
name: glb-asset-pipeline
description: Compress raw .glb 3D diorama models with Meshopt and KTX2/WebP, enforce the 2.5 MB mobile budget, and update the asset manifest. Use when adding or updating any 3D model under assets-raw/.
---

# GLB Asset Compression Pipeline

1. Locate raw `.glb` files in `assets-raw/`. Do not read binary `.glb`, `.ktx2`, or `.webp` contents directly; inspect only filenames and byte sizes via CLI.
2. Run optimization using `@gltf-transform/cli`:
   `pnpm dlx @gltf-transform/cli optimize assets-raw/<name>.glb public/models/<name>.glb --compress meshopt --texture-compress ktx2 --texture-size 1024 --simplify`
   (If KTX2 encoder is unavailable locally, fall back to `--texture-compress webp` and warn the user.)
3. Inspect the output file size:
   - If size exceeds `2.5 MB` (`2,621,440` bytes), report the exact size and suggest lowering `--texture-size` to `512` or decimating geometry in Blender.
4. Verify a matching poster image exists at `public/posters/<name>.webp` (or `.avif`) and is under `150 KB`.
5. Output a concise summary table of raw size, compressed size, poster size, and pass/fail status.
