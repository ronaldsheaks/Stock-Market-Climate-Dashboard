const BASE_URL = "https://api.twelvedata.com";
const API_KEY = import.meta.env.VITE_TWELVE_DATA_API_KEY;

export function hasTwelveDataKey() {
  return Boolean(API_KEY?.trim());
}

function requireApiKey() {
  if (!hasTwelveDataKey()) {
    throw new Error("Missing VITE_TWELVE_DATA_API_KEY in .env.local");
  }
}

async function twelveDataRequest(path, params = {}) {
  requireApiKey();

  const url = new URL(`${BASE_URL}${path}`);

  Object.entries({ ...params, apikey: API_KEY }).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (data?.status === "error") {
    throw new Error(data.message || "Twelve Data request failed");
  }

  return data;
}

export async function fetchQuote(symbol) {
  return twelveDataRequest("/quote", {
    symbol,
    interval: "1day",
  });
}

async function fetchIndicator(endpoint, symbol, params = {}) {
  const data = await twelveDataRequest(`/${endpoint}`, {
    symbol,
    interval: "1day",
    outputsize: 1,
    ...params,
  });

  return data?.values?.[0] ?? null;
}

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

export function formatPrice(value) {
  const num = toNumber(value);
  if (num === null) return "--";

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: num >= 1000 ? 2 : 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatPercent(value) {
  const num = toNumber(value);
  if (num === null) return "--";

  return `${num > 0 ? "+" : ""}${num.toFixed(2)}%`;
}

export function formatVolume(value) {
  const num = toNumber(value);
  if (num === null) return "--";

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(num);
}

function formatIndicatorValue(value) {
  const num = toNumber(value);
  return num === null ? "--" : num.toFixed(2);
}

function formatBollinger(raw) {
  if (!raw) return "--";

  const upper =
    raw.upper_band ?? raw.upperband ?? raw.upper ?? raw.upper_bb ?? null;
  const lower =
    raw.lower_band ?? raw.lowerband ?? raw.lower ?? raw.lower_bb ?? null;

  const upperNum = toNumber(upper);
  const lowerNum = toNumber(lower);

  if (upperNum === null || lowerNum === null) return "--";

  return `U: ${upperNum.toFixed(2)} | L: ${lowerNum.toFixed(2)}`;
}

export async function fetchIndicators(symbol) {
  const [rsi, sma] = await Promise.all([
  fetchIndicator("rsi", symbol, { rsi_length: 14 }),
  fetchIndicator("sma", symbol, { time_period: 20 }),
]);

return {
  rsi: formatIndicatorValue(rsi?.rsi),
  macd: "--",
  sma20: formatIndicatorValue(sma?.sma),
  ema20: "--",
  bollinger: "--",
};

  return {
    rsi: formatIndicatorValue(rsi?.rsi),
    macd: formatIndicatorValue(macd?.macd),
    sma20: formatIndicatorValue(sma?.sma),
    ema20: formatIndicatorValue(ema?.ema),
    bollinger: formatBollinger(bbands),
  };
}