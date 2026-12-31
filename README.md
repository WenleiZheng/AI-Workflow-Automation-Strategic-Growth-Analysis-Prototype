# Digital health scenario calculator

A single-page tool that sizes a hypothetical subscription health product from public World Bank
data and a few adjustable assumptions, so the effect of each assumption is visible.

![CI](https://github.com/WenleiZheng/AI-Workflow-Automation-Strategic-Growth-Analysis-Prototype/actions/workflows/ci.yml/badge.svg)

The repository name is broader than what is built: there is no AI, language model or automation
here. It is a static HTML page with arithmetic in JavaScript. The workflow panel on the page is a
sketch of an idea and is labelled as not built.

## In 30 seconds

| | |
|---|---|
| **Problem** | A market-size figure hides the assumptions that produce it. |
| **Approach** | A static page computes users and revenue from adjustable inputs, two of which can be anchored on World Bank data. |
| **Finding** | Loading France's figures moves annual recurring revenue from USD 3.9M to USD 14M, a result that rests on two assumed 8% shares. |
| **Limit** | A way to compare scenarios, not a forecast: no cost side, churn model or uncertainty ranges. |

## Example

With the default assumptions (300,000 addressable patients, 2.6% penetration, USD 42 per month):
7,800 users in year 3 and USD 3.9M annual recurring revenue. Loading France's figures (retrieved
December 2026: 69M people, 22.5% aged 65+, USD 5,327 health spend per head) moves this to 1.25M
addressable patients, USD 36 per month and USD 14M.

That jump comes from two 8% shares that are assumptions, not estimates, so read the tool as a way to
compare scenarios and not as a forecast.

## Run

Open `index.html` in a browser. No build or install step; "Load World Bank data" needs internet.

```bash
node --test
```

## Calculations

| Quantity | Formula |
|---|---|
| Addressable patients | population x share aged 65+ x 8%, rounded to 50,000 |
| Monthly ARPU (USD) | health spend per capita / 12 x 8% |
| Year-3 users | addressable patients x penetration |
| Year-3 ARR | year-3 users x ARPU x 12 |
| Users by month | year-3 users x (month / 36) ^ 1.18 |
| Hours saved per month | 420 x automation coverage |
| Decision signal | weighted sum of penetration, activation, retention and automation, minus a low-retention penalty; 78+ Scale, 58-77 Pilot, else Hold |

[model.js](model.js) holds these and is what the tests cover. The World Bank indicators are
`SP.POP.TOTL`, `SP.POP.65UP.TO.ZS` and `SH.XPD.CHEX.PC.CD`.

## Design decisions

- The calculations sit in [model.js](model.js) with no DOM access, so Node can test them without a browser.
- The assumed shares are named constants, marked in the code as assumptions rather than estimates.
- Market size and price from country data are clamped to the slider ranges, and a test checks that a large country stays inside them.
- If the World Bank request fails, the page says so and leaves the current inputs unchanged.

## Limitations

- Activation and retention affect only the decision score, not users or revenue.
- The score weights are hand-picked and not validated; the default scenario already scores "Scale".
- Health spend per head is not willingness to pay, and age 65+ is not a patient population.
- No cost side, churn model or uncertainty ranges.
