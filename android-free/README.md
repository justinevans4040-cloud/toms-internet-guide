# Tom's Internet Guide 1.1 — Free Android build

This Android wrapper packages the preserved `source/` snapshot used for the Microsoft Store 1.1 release line. It does not modify `source/`, `app/`, the Windows package, or the Partner Center product.

The APK is a direct-install build with no billing dependency, in-app purchase, subscription check, advertising SDK, analytics SDK, or application account requirement. Learning content and progress remain local to the device.

The GitHub Actions build copies the preserved 1.1 web assets into the Android application at build time, runs `verify_free_build.mjs`, creates a signed debug APK suitable for direct sideloading, calculates SHA-256, and uploads both files as one workflow artifact.
