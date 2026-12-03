# Fastest Top-10 Most Frequent Lines

Entry for the make.fun bounty `u-kin-fastest-top-10-most-frequent-lines-b60a8497`.

Approach: read the whole input as latin-1 (one char per byte, so JS string
order equals byte order), split on `\n`, count with a `Map`, then pick the
top 10 with a partial selection (count desc, bytes asc) instead of a full
sort. V8 flags (`--no-opt --no-lazy --no-incremental-marking`) keep the
cold single-shot process fast.

Local grade: 100/100 on the 4 public examples (grade-local, process driver).
Local CPU on the 4.7 MB practice case: ~102 ms net of the null entry
(median of 7 interleaved runs, 1 CPU), ~32% faster than the plain
split + Map + full-sort baseline.
