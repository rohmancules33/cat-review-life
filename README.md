# Your Cat's One-Line Review of Your Life

Entry for [Your Cat's One-Line Review of Your Life](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).

Writes the one-line review (108 characters, within the 1–199 character gate) to `entry.txt` in the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cat node main.ts
cat /tmp/out-cat/entry.txt
```

Output directory: `$MAKEFUN_OUTPUT_DIR`, else `argv[2]`, else `/output`.
