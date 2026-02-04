const { generateSerialNumbers, createBatches } = require("./batcher");
const { fetchDeviceData } = require("./apiclient");
const { runWithRateLimit } = require("./ratelimiter");
const { aggregateResults } = require("./aggregator");

async function main() {
  console.log("🔢 Generating serial numbers...");
  const serials = generateSerialNumbers();

  console.log("📦 Creating batches...");
  const batches = createBatches(serials);

  const tasks = batches.map((batch) => {
    return () => fetchDeviceData(batch);
  });

  console.log("⏱️ Fetching data (1 req/sec)...");
  const responses = await runWithRateLimit(tasks);

  console.log("🧩 Aggregating results...");
  const aggregated = aggregateResults(responses);

  console.log("✅ Done!");
  console.log(`Total devices fetched: ${Object.keys(aggregated).length}`);
}

main();
