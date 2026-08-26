# Next.js 16.3.3 PPR metadata-order reproduction

This reproduction shows a Next.js 16.3.3 ordering change with Cache Components:

- a parent layout exports static title, description, canonical, and Googlebot metadata;
- the page has query-sensitive `generateMetadata` so query variants can be `noindex,follow`;
- `htmlLimitedBots: /$^/` deliberately avoids user-agent-specific rendering;
- a large static shell makes the byte-order difference easy to observe.

With 16.3.3, browser and Googlebot requests both use the postponed PPR response. The merged parent metadata appears after the static shell. With the otherwise identical 16.2.11 control, Googlebot receives buffered metadata near the start of the response.

Measured with Node.js 24.18.0 and the included script:

| Next.js | Request | `x-nextjs-postponed` | title | description | canonical | Googlebot meta | H1 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 16.2.11 | browser | 1 | 288,029 B | 288,066 B | 288,200 B | 288,142 B | 686 B |
| 16.2.11 | Googlebot | absent | 517 B | 554 B | 688 B | 630 B | 838 B |
| 16.3.3 | browser | 1 | 288,044 B | 288,081 B | 288,215 B | 288,157 B | 701 B |
| 16.3.3 | Googlebot | 1 | 288,044 B | 288,081 B | 288,215 B | 288,157 B | 701 B |

The behavior also reproduces on `16.4.0-canary.8`: the Googlebot title begins at 288,256 B and `x-nextjs-postponed` is `1`.

## Run

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

In another shell:

```sh
pnpm measure
```

To run the control, change both `next` and the matching lockfile resolution to 16.2.11 with `pnpm add next@16.2.11 --save-exact`, then rebuild and measure again.

The complete 16.3.3 response still contains the correct metadata. The problem demonstrated here is response ordering, not missing metadata. It appears to follow the intentional DOM-capable-crawler change in [#96367](https://github.com/vercel/next.js/pull/96367); this reproduction records the resulting byte-order consequence for applications that keep query-state robots metadata dynamic.
