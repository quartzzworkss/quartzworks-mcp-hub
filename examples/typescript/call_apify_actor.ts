// Minimal TypeScript example calling a Quartz Works Actor via Apify REST API v2
const APIFY_TOKEN = process.env.APIFY_TOKEN!;
const ACTOR_ID = "quartzworks~sec-edgar-filings-insider-api";

async function main() {
  const res = await fetch(
    `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${APIFY_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mode: "financial_facts",
        tickers: ["NVDA", "AAPL"],
        periodType: "annual",
        maxPeriodsPerCompany: 3,
      }),
    }
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  console.log(await res.json());
}

main();
