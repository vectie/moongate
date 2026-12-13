# Offline usage and HAR checks

From the MoonGate repository root, build the commands and run all nine
workflows. These 181 process checks use the fixtures under `examples`.
No gateway, provider, account or spreadsheet application is needed.

```sh
moon build --target native --deny-warn cmd/main cmd/import_usage_csv \
  cmd/import_batch_usage cmd/inspect_har cmd/import_chat_capture \
  cmd/import_ollama_capture cmd/merge_usage cmd/price_usage \
  cmd/latency_usage cmd/export_usage_csv
commands="$PWD/_build/native/debug/build/vectie/moongate/cmd"
export MOON_NATIVE_LOCK="${MOON_NATIVE_LOCK:-$PWD/_build/native-usage.lock}"
moon run tests/usage_cli --target native --deny-warn -- \
  all "$commands" "$PWD" "$PWD/_build/usage-checks"
```

Use the command directory printed by the build if the workspace layout
differs. Choose a **new output directory** each run. Each suite saves stdout
and stderr by case and writes either `verification.json` or `result.json`
after checking the fixture hashes. The two CSV workflows and Ollama keep
a 4 GiB free-space reserve, measured with `df -Pk`. The CSV workflows also
use Git to record the source revision. They require a shared lock file.
Ollama honors the same lock when configured.

To repeat one suite, pass its name, the primary executable, the companion
when listed, the source root and a new output directory.

```sh
moon run tests/usage_cli --target native --deny-warn -- \
  usage_latency "$commands/main/main.exe" \
  "$commands/latency_usage/latency_usage.exe" "$PWD" "$PWD/_build/latency-check"
```

| Suite | Primary command | Companion |
| --- | --- | --- |
| `anthropic_batch` | import_batch_usage | import_usage_csv |
| `batch_request_join` | main | import_batch_usage |
| `chat_capture` | import_chat_capture | export_usage_csv |
| `har_diagnostics` | inspect_har | |
| `ollama_capture` | import_ollama_capture | import_usage_csv |
| `usage_export` | export_usage_csv | |
| `usage_latency` | main | latency_usage |
| `usage_merge` | main | merge_usage |
| `usage_price` | price_usage | import_usage_csv |

Use synthetic fixtures only. The explorer accepts literal text as a process
argument, which can appear in a process listing. The independent CSV reader
checks quoted and multiline fields, formula protection and unknown values.
Its focused unit tests run with `moon test tests/usage_cli --target native`.
