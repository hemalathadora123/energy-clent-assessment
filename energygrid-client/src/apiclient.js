const axios = require("axios");
const crypto = require("crypto");

const BASE_URL = "http://localhost:3000";
const ENDPOINT = "/device/real/query";
const TOKEN = "interview_token_123";

function generateSignature(urlPath, token, timestamp) {
  return crypto
    .createHash("md5")
    .update(urlPath + token + timestamp)
    .digest("hex");
}

async function fetchDeviceData(snList, retries = 3) {
  const timestamp = Date.now().toString();
  const signature = generateSignature(ENDPOINT, TOKEN, timestamp);

  try {
    const response = await axios.post(
      BASE_URL + ENDPOINT,
      { sn_list: snList }, // ✅ EXACT key server expects
      {
        headers: {
          timestamp: timestamp,
          signature: signature,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 429 && retries > 0) {
      console.log("⚠️ 429 received. Retrying...");
      await new Promise((r) => setTimeout(r, 1200));
      return fetchDeviceData(snList, retries - 1);
    }
    throw error;
  }
}

module.exports = { fetchDeviceData };
