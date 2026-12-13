# MoonGate browser sources

The dashboard shell, core, authentication and shared reads, suite inventory,
interface localization, participant registration, provider accounts, model discovery,
connection health, account switching, staged bindings, backup routing,
usage, request data, saved reviews, comparisons, the operations monitor,
policy allocation and file readers for transcripts and usage records are
MoonBit packages.
The dashboard loads generated scripts in `public/assets`. The standalone
Route Scenario Studio and OpenAPI response explorer load the generated
scripts in `route_studio`. A rebuild needs the MoonBit toolchain and
Node.js for the JS target, with no checkout of another product.

From the repository root, run

```sh
cd browser
moon fmt
moon info --target js
moon check --target js --deny-warn
moon test --target js --deny-warn
moon build binding_test cohort_test cohorts connections core framework i18n mock operations register requests_test resilience responses setup setup_test shell smoke studio suite transcript usage usage_file_test --target js --release
moon run build --target js
moon run build --target js -- --check
```

For a freshness check, build the release targets and run only the final
`--check` command. The compiler output must match the checked-in scripts.
The catalog build reads the two keyed dictionaries in `../locales` and
the dashboard's literal labels and templates in `i18n/`. The runtime is
adapted locally from MoonLib and includes the dashboard's label lookup
and interface-settings selector. Keep user content outside localization.

## Offline browser checks

With the release targets built, supply an absolute Chrome executable path
and a new absolute output directory. For example, from this directory,

```sh
moon run verify.mbtx --target native -- \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "$PWD/_build/offline-$(date +%s)"
```

The runner opens local files in an isolated profile, writes DOM and browser
logs to that directory and fails if any scenario misses its assertions.
The dashboard, setup, suite, transcript and allocation probes are synthetic.
The dashboard uses the shipped Lepusa shell with network access disabled.
Registration submits no participant data.

The transcript asset installs both the transcript and usage file readers.
The build also generates the Node integration tests in `../tests` from
`binding_test`, `cohort_test`, `requests_test`, `setup_test` and
`usage_file_test`. Run `node --test tests/*.test.cjs` at the repository
root for the standalone checks. Run `moon test --target native` there to
exercise the three additional cases that need authenticated local fixtures.
