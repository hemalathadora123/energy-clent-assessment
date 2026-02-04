function generateSerialNumbers() {
  const list = [];
  for (let i = 0; i < 500; i++) {
    list.push(`SN-${String(i).padStart(3, "0")}`);
  }
  return list;
}

function createBatches(serials, size = 10) {
  const batches = [];
  for (let i = 0; i < serials.length; i += size) {
    batches.push(serials.slice(i, i + size));
  }
  return batches;
}

module.exports = { generateSerialNumbers, createBatches };
