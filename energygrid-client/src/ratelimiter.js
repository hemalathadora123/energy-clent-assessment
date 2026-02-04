function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithRateLimit(tasks) {
  const results = [];

  for (const task of tasks) {
    const result = await task();
    results.push(result);
    await sleep(1000); // ✅ strict 1 req/sec
  }

  return results;
}

module.exports = { runWithRateLimit };
