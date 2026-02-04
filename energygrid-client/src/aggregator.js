function aggregateResults(responses) {
  const finalData = {};

  for (const res of responses) {
    if (res && res.data) {
      for (const device of res.data) {
        finalData[device.sn] = device;
      }
    }
  }

  return finalData;
}

module.exports = { aggregateResults };
