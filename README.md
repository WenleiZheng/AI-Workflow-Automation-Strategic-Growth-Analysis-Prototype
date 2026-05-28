# AI Workflow Automation & Strategic Growth Dashboard

An interactive founder-office prototype for evaluating a digital health growth opportunity.

The project combines public macro data, scenario modelling, KPI dashboards, and an LLM-inspired workflow automation layer. It is designed to show how a Founder Associate, CTO office, or AI strategy intern could turn scattered market signals into a concise executive decision view.

## Live Demo

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python -m http.server 8767
```

Then open:

```text
http://127.0.0.1:8767/
```

No frontend framework, package installation, or build step is required.

## What The Dashboard Does

The dashboard answers four practical questions:

1. How large could the opportunity be?
2. How sensitive is ARR to market penetration, ARPU, activation, and retention?
3. Which strategic initiatives should be prioritized?
4. How much founder-office time could be saved by automating research-to-memo workflows?

## Key Features

- **Live public data integration**: pulls country-level macro indicators from the World Bank Indicators API.
- **Scenario modelling**: compares Base, Growth, and Stress cases.
- **Executive KPI dashboard**: calculates Year-3 users, Year-3 ARR, monthly ops hours saved, and decision signal.
- **Interactive sensitivity analysis**: sliders update the dashboard, chart, memo, and initiative ranking in real time.
- **LLM workflow prototype**: simulates a research intake, action extraction, weekly update, and decision memo flow.
- **Manager-friendly output**: converts assumptions into a structured executive pack rather than stopping at raw charts.

## Data Sources

The demo uses the World Bank World Development Indicators API:

- `SP.POP.TOTL`: total population.
- `SP.POP.65UP.TO.ZS`: population ages 65 and above as a percentage of total population.
- `SH.XPD.CHEX.PC.CD`: current health expenditure per capita.

Documentation:

```text
https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
```

## How The Real Data Is Used

After clicking **Load World Bank data**, the app fetches the latest available non-null values for the selected country.

Those macro indicators are translated into two market assumptions:

```text
Addressable patients = population aged 65+ x 8%
Monthly ARPU proxy = monthly health expenditure per capita x 8%
```

The app then applies scenario-specific multipliers:

| Scenario | Market logic | Product logic |
|---|---|---|
| Base | Uses the macro-data anchor as-is | Moderate penetration, activation, retention, and automation |
| Growth | Larger reachable market and higher price proxy | Stronger activation, retention, and automation |
| Stress | Smaller reachable market and lower price proxy | Weaker activation, retention, and automation |

## Model Logic

The main calculations are intentionally transparent:

```text
Year-3 users = addressable patients x 3-year penetration
Year-3 ARR = Year-3 users x monthly ARPU x 12
Monthly ops hours saved = 420 baseline monthly workflow hours x automation coverage
Decision score = weighted score across penetration, activation, retention, and automation
```

The decision score is capped at 100:

```text
Scale: 78-100
Pilot: 58-77
Hold: below 58
```

## Project Structure

```text
.
├── index.html       # Single-page interactive dashboard
├── smoke_test.js    # Basic static validation for the HTML and inline script
└── README.md        # Project overview, assumptions, and limitations
```

## How To Run A Basic Check

If Node.js is available:

```bash
node smoke_test.js
```

Expected output:

```text
syntax ok
required ids ok
range controls 7
```

## Why This Project Is Useful

This prototype demonstrates more than dashboard building.

It shows the ability to:

- translate an ambiguous growth opportunity into a decision model;
- connect external data sources to a business case;
- separate real data from explicit assumptions;
- create a lightweight executive-facing tool without overengineering;
- turn research and KPI signals into weekly updates, decision memos, and prioritized initiatives;
- communicate uncertainty through scenarios instead of presenting a single fragile forecast.

## Current Limitations

The project is a prototype, not a production forecasting system.

Main limitations:

- **Macro data only**: World Bank data supports market anchoring, but not company-specific funnel performance.
- **Heuristic TAM estimate**: `65+ population x 8%` is a proxy. A production model should use disease prevalence, target segment definition, reimbursement context, and eligibility criteria.
- **ARPU proxy**: health expenditure per capita is not the same as actual willingness to pay or contract value.
- **No real product analytics yet**: activation, retention, penetration, and automation coverage are adjustable assumptions, not connected to GA4, Mixpanel, CRM, payment, or internal workflow logs.
- **LLM workflow is simulated**: the current version generates structured memo outputs from dashboard assumptions; it does not yet call an LLM API.
- **No backend or persistence**: all logic runs in the browser and no historical scenario runs are stored.

## Practical Next Steps

To make this closer to a production-quality internal tool:

1. Replace the TAM heuristic with disease-specific prevalence and eligibility data.
2. Add CSV upload for CRM, funnel, subscription, or workflow-log data.
3. Add a small backend with FastAPI or Node.js to store scenarios and audit assumptions.
4. Connect an LLM API to summarize research notes and extract action items.
5. Export the executive pack to PDF or PowerPoint.
6. Add confidence ranges and sensitivity tornado charts.

## Suggested Interview Narrative

Use this framing:

> I built this as a founder-office decision prototype. It connects public macro data with adjustable product assumptions, then turns the analysis into KPIs, scenarios, initiative prioritization, and an executive memo. The goal is not to claim perfect forecasting accuracy. The goal is to make assumptions explicit, test sensitivity quickly, and help a CTO or founder decide whether to scale, pilot, or hold a digital health opportunity.

This is the key distinction:

```text
Real data anchors the market context.
Scenario assumptions model product execution uncertainty.
The dashboard turns both into an executive decision workflow.
```
