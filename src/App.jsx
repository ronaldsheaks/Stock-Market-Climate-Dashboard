import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { UNIVERSES } from "./data/universes";
import {
  fetchIndicators,
  fetchQuote,
  formatPercent,
  formatPrice,
  formatVolume,
  hasTwelveDataKey,
} from "./services/twelveData";

function App() {
  const [selectedUniverse, setSelectedUniverse] = useState("sp500");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTicker, setSelectedTicker] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [animateBars, setAnimateBars] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [stockLoading, setStockLoading] = useState(false);
  const [stockError, setStockError] = useState("");

  const currentMarket = UNIVERSES[selectedUniverse];
  
  const [stockCache, setStockCache] = useState({});

  useEffect(() => {
    setSearchTerm("");
    setSelectedTicker(null);
    setSelectedSector(null);
    setStockError("");
    setAnimateBars(false);
    setLastUpdated(
      new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })
    );

    const timer = setTimeout(() => {
      setAnimateBars(true);
    }, 80);

    return () => clearTimeout(timer);
  }, [selectedUniverse]);

  const sortedSectors = useMemo(() => {
    return [...currentMarket.sectors].sort((a, b) => b.value - a.value);
  }, [currentMarket]);

  const maxAbsValue = useMemo(() => {
    return Math.max(...sortedSectors.map((item) => Math.abs(item.value)));
  }, [sortedSectors]);

  const filteredTickers = useMemo(() => {
    if (!searchTerm.trim()) return currentMarket.tickers;

    const term = searchTerm.toLowerCase();

    return currentMarket.tickers.filter((stock) => {
      return (
        stock.ticker.toLowerCase().includes(term) ||
        stock.name.toLowerCase().includes(term)
      );
    });
  }, [searchTerm, currentMarket]);

  const handleTickerSelect = async (stock) => {
    setSelectedSector(stock.sector);
    setSelectedTicker(stock);
    setSearchTerm(stock.ticker);
    setStockError("");
    
    if (stockCache[stock.ticker]) {
  setSelectedSector(stock.sector);
  setSelectedTicker(stockCache[stock.ticker]);
  setSearchTerm(stock.ticker);
  setStockError("");
  return;
}

  const enrichedStock = {
  ...stock,
  price: formatPrice(quote.close),
  changePct: formatPercent(quote.percent_change),
  indicators: {
    ...stock.indicators,
    ...indicators,
    volume: formatVolume(quote.volume),
  },
};

setSelectedTicker(enrichedStock);
setStockCache((prev) => ({
  ...prev,
  [stock.ticker]: enrichedStock,
}));

    if (!hasTwelveDataKey()) {
      return;
    }

    setStockLoading(true);

    try {
      const [quote, indicators] = await Promise.all([
        fetchQuote(stock.ticker),
        fetchIndicators(stock.ticker),
      ]);

      setSelectedTicker({
        ...stock,
        price: formatPrice(quote.close),
        changePct: formatPercent(quote.percent_change),
        indicators: {
          ...stock.indicators,
          ...indicators,
          volume: formatVolume(quote.volume),
        },
      });

      setLastUpdated(
        new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })
      );
    } catch (error) {
      setStockError(error.message || "Unable to load live stock data.");
    } finally {
      setStockLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div>
          <p className="eyebrow">Dashboard Prototype</p>
          <h1>Stock Market Climate</h1>
          <p className="subcopy">
            Universe: <strong>{currentMarket.label}</strong> · Last updated:{" "}
            <strong>{lastUpdated}</strong>
          </p>
        </div>

        <div className="universe-toggle">
          <button
            className={selectedUniverse === "sp500" ? "active" : ""}
            onClick={() => setSelectedUniverse("sp500")}
          >
            S&amp;P 500
          </button>
          <button
            className={selectedUniverse === "dow30" ? "active" : ""}
            onClick={() => setSelectedUniverse("dow30")}
          >
            Dow 30
          </button>
          <button
            className={selectedUniverse === "nasdaq100" ? "active" : ""}
            onClick={() => setSelectedUniverse("nasdaq100")}
          >
            Nasdaq-100
          </button>
        </div>
      </header>

      <section className="index-grid">
        {currentMarket.indices.map((item) => (
          <div className="index-card" key={item.name}>
            <span className="card-label">{item.name}</span>
            <h3>{item.value}</h3>
            <p className={item.change.startsWith("-") ? "negative" : "positive"}>
              {item.change}
            </p>
          </div>
        ))}
      </section>

      <section className="hero-panel panel">
        <div className="panel-header">
          <div>
            <p className="section-kicker">Hero Chart</p>
            <h2>{currentMarket.label} Sector Climate</h2>
          </div>
          <p className="helper-text">
            Click a sector bar, or search a ticker below.
          </p>
        </div>

        <div className="sector-chart">
          {sortedSectors.map((item) => {
            const widthPct = (Math.abs(item.value) / maxAbsValue) * 100;
            const isPositive = item.value >= 0;
            const isSelected = selectedSector === item.sector;

            return (
              <button
                key={item.sector}
                className={`sector-row ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedSector(item.sector)}
              >
                <span className="sector-name">{item.sector}</span>

                <div className="bar-track">
                  <div
                    className={`bar-fill ${
                      isPositive ? "bar-positive" : "bar-negative"
                    }`}
                    style={{
                      width: animateBars ? `${widthPct}%` : "0%",
                    }}
                  />
                </div>

                <span className={isPositive ? "value positive" : "value negative"}>
                  {item.value > 0 ? "+" : ""}
                  {item.value.toFixed(2)}%
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bottom-grid">
        <div className="panel search-panel">
          <div className="panel-header">
            <div>
              <p className="section-kicker">Ticker Search</p>
              <h2>Find a stock</h2>
            </div>
          </div>

          {!hasTwelveDataKey() && (
            <div className="empty-state" style={{ marginBottom: "14px" }}>
              No API key detected. Search still works, but quote + indicator
              widgets will stay on prototype values until you add{" "}
              <strong>VITE_TWELVE_DATA_API_KEY</strong>.
            </div>
          )}

          <input
            className="ticker-input"
            type="text"
            placeholder={`Search ${currentMarket.label} tickers...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="ticker-list">
            {filteredTickers.slice(0, 8).map((stock) => (
              <button
                key={stock.ticker}
                className={`ticker-item ${
                  selectedTicker?.ticker === stock.ticker ? "ticker-active" : ""
                }`}
                onClick={() => handleTickerSelect(stock)}
              >
                <div>
                  <strong>{stock.ticker}</strong>
                  <p>{stock.name}</p>
                </div>
                <span>{stock.sector}</span>
              </button>
            ))}

            {filteredTickers.length === 0 && (
              <div className="empty-state">No matching ticker found.</div>
            )}
          </div>

          {stockError && <div className="empty-state">{stockError}</div>}

          <div className="stock-summary">
            {selectedTicker ? (
              <>
                <p className="section-kicker">Selected Stock</p>
                <h3>
                  {selectedTicker.ticker} · {selectedTicker.name}
                </h3>
                <p className="summary-line">
                  Sector: <strong>{selectedTicker.sector}</strong>
                </p>
                <p className="summary-line">
                  Price: <strong>${selectedTicker.price ?? "--"}</strong>
                </p>
                <p
                  className={`summary-line ${
                    selectedTicker.changePct?.startsWith("-")
                      ? "negative"
                      : "positive"
                  }`}
                >
                  Change: <strong>{selectedTicker.changePct ?? "--"}</strong>
                </p>
                {stockLoading && (
                  <p className="summary-line">Loading live quote...</p>
                )}
              </>
            ) : (
              <>
                <p className="section-kicker">Selected Stock</p>
                <h3>Nothing selected yet</h3>
                <p className="summary-line">
                  Search a ticker to highlight its sector and load indicators.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="panel indicators-panel">
          <div className="panel-header">
            <div>
              <p className="section-kicker">Technical Indicators</p>
              <h2>Widgets</h2>
            </div>
          </div>

          <div className="indicator-grid">
            <IndicatorCard
              label="RSI"
              value={selectedTicker?.indicators?.rsi ?? "--"}
            />
            <IndicatorCard
              label="MACD"
              value={selectedTicker?.indicators?.macd ?? "--"}
            />
            <IndicatorCard
              label="SMA (20)"
              value={selectedTicker?.indicators?.sma20 ?? "--"}
            />
            <IndicatorCard
              label="EMA (20)"
              value={selectedTicker?.indicators?.ema20 ?? "--"}
            />
            <IndicatorCard
              label="Bollinger"
              value={selectedTicker?.indicators?.bollinger ?? "--"}
            />
            <IndicatorCard
              label="Volume"
              value={selectedTicker?.indicators?.volume ?? "--"}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function IndicatorCard({ label, value }) {
  return (
    <div className="indicator-card">
      <p>{label}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default App;