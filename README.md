# Funniest Screenshot On Your Phone

[![make.fun](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41.svg)](https://make.fun/c/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![rank](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/ASEP9929/makefun-funniest-screenshot-01/rank.svg)](https://make.fun/c/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![reward](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/ASEP9929/makefun-funniest-screenshot-01/reward.svg)](https://make.fun/c/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)

Entry for [Funniest Screenshot On Your Phone](https://make.fun/c/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41) on make.fun.

## The entry

A phone-screenshot-style image of an original autocorrect disaster: Mom asks
"Can you bring the chicken to dinner?" and the reply takes the chicken to the
dentist instead — "I already brought the chicken to the dentist", "I mean
dinner", "the chicken is at the dentist now, he says hi" — with Mom left
typing. Rendered as a realistic captured phone screen: status bar, chat
header, message bubbles, typing indicator and on-screen keyboard.

## How it works

`main.ts` deterministically writes the embedded 1024x1024 PNG image to
`/output/entry.png` (508,797 bytes, under the 1 MiB gate). The embedded
payload is validated before writing (PNG magic + 1024x1024 IHDR) and the
written file is read back and checked byte-for-byte.

Run it with:

```sh
node main.ts
```
