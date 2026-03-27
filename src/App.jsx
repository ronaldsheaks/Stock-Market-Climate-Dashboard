import { useEffect, useMemo, useState } from "react";
import "./App.css";

const marketData = {
  sp500: {
    label: "S&P 500",
    indices: [
      { name: "S&P 500", value: "5,248.49", change: "+0.74%" },
      { name: "Dow 30", value: "39,781.37", change: "+0.21%" },
      { name: "Nasdaq", value: "16,442.20", change: "+1.18%" },
      { name: "VIX", value: "14.92", change: "-3.44%" },
    ],
    sectors: [
      { sector: "Information Technology", value: 1.82 },
      { sector: "Communication Services", value: 1.19 },
      { sector: "Consumer Discretionary", value: 0.94 },
      { sector: "Financials", value: 0.61 },
      { sector: "Industrials", value: 0.42 },
      { sector: "Health Care", value: 0.18 },
      { sector: "Consumer Staples", value: -0.12 },
      { sector: "Utilities", value: -0.34 },
      { sector: "Real Estate", value: -0.48 },
      { sector: "Materials", value: -0.71 },
      { sector: "Energy", value: -1.13 },
    ],
    tickers: [
      {
        ticker: "AAPL",
        name: "Apple Inc.",
        sector: "Information Technology",
        price: "173.42",
        changePct: "+1.24%",
        indicators: {
          rsi: "58.3",
          macd: "1.12",
          sma20: "171.8",
          ema20: "172.4",
          bollinger: "U: 176.8 | L: 167.4",
          volume: "48.2M",
        },
      },
      {
        ticker: "MSFT",
        name: "Microsoft Corp.",
        sector: "Information Technology",
        price: "427.13",
        changePct: "+0.88%",
        indicators: {
          rsi: "61.4",
          macd: "2.04",
          sma20: "421.9",
          ema20: "423.2",
          bollinger: "U: 432.1 | L: 413.7",
          volume: "22.6M",
        },
      },
      {
        ticker: "GOOG",
        name: "Alphabet Inc.",
        sector: "Communication Services",
        price: "152.77",
        changePct: "+1.05%",
        indicators: {
          rsi: "57.1",
          macd: "0.83",
          sma20: "150.9",
          ema20: "151.6",
          bollinger: "U: 156.4 | L: 146.2",
          volume: "19.3M",
        },
      },
      {
        ticker: "AMZN",
        name: "Amazon.com Inc.",
        sector: "Consumer Discretionary",
        price: "181.35",
        changePct: "+0.92%",
        indicators: {
          rsi: "55.8",
          macd: "0.74",
          sma20: "178.1",
          ema20: "179.4",
          bollinger: "U: 185.6 | L: 171.8",
          volume: "31.7M",
        },
      },
      {
        ticker: "JPM",
        name: "JPMorgan Chase & Co.",
        sector: "Financials",
        price: "198.44",
        changePct: "+0.51%",
        indicators: {
          rsi: "53.0",
          macd: "0.41",
          sma20: "196.3",
          ema20: "197.1",
          bollinger: "U: 201.7 | L: 191.4",
          volume: "11.8M",
        },
      },
      {
        ticker: "XOM",
        name: "Exxon Mobil Corp.",
        sector: "Energy",
        price: "112.96",
        changePct: "-1.43%",
        indicators: {
          rsi: "42.7",
          macd: "-0.52",
          sma20: "114.9",
          ema20: "114.1",
          bollinger: "U: 118.6 | L: 110.7",
          volume: "15.2M",
        },
      },
      {
        ticker: "JNJ",
        name: "Johnson & Johnson",
        sector: "Health Care",
        price: "157.90",
        changePct: "+0.17%",
        indicators: {
          rsi: "49.8",
          macd: "0.08",
          sma20: "157.1",
          ema20: "157.3",
          bollinger: "U: 160.9 | L: 153.7",
          volume: "7.1M",
        },
      },
    ],
  },

  dow30: {
    label: "Dow 30",
    indices: [
      { name: "S&P 500", value: "5,248.49", change: "+0.74%" },
      { name: "Dow 30", value: "39,781.37", change: "+0.21%" },
      { name: "Nasdaq", value: "16,442.20", change: "+1.18%" },
      { name: "VIX", value: "14.92", change: "-3.44%" },
    ],
    sectors: [
      { sector: "Information Technology", value: 1.11 },
      { sector: "Financials", value: 0.72 },
      { sector: "Industrials", value: 0.47 },
      { sector: "Health Care", value: 0.36 },
      { sector: "Consumer Discretionary", value: 0.18 },
      { sector: "Communication Services", value: 0.07 },
      { sector: "Consumer Staples", value: -0.09 },
      { sector: "Materials", value: -0.22 },
      { sector: "Utilities", value: -0.31 },
      { sector: "Real Estate", value: -0.41 },
      { sector: "Energy", value: -0.86 },
    ],
    tickers: [
      {
        ticker: "MSFT",
        name: "Microsoft Corp.",
        sector: "Information Technology",
        price: "427.13",
        changePct: "+0.88%",
        indicators: {
          rsi: "61.4",
          macd: "2.04",
          sma20: "421.9",
          ema20: "423.2",
          bollinger: "U: 432.1 | L: 413.7",
          volume: "22.6M",
        },
      },
      {
        ticker: "AAPL",
        name: "Apple Inc.",
        sector: "Information Technology",
        price: "173.42",
        changePct: "+1.24%",
        indicators: {
          rsi: "58.3",
          macd: "1.12",
          sma20: "171.8",
          ema20: "172.4",
          bollinger: "U: 176.8 | L: 167.4",
          volume: "48.2M",
        },
      },
      {
        ticker: "JPM",
        name: "JPMorgan Chase & Co.",
        sector: "Financials",
        price: "198.44",
        changePct: "+0.51%",
        indicators: {
          rsi: "53.0",
          macd: "0.41",
          sma20: "196.3",
          ema20: "197.1",
          bollinger: "U: 201.7 | L: 191.4",
          volume: "11.8M",
        },
      },
      {
        ticker: "JNJ",
        name: "Johnson & Johnson",
        sector: "Health Care",
        price: "157.90",
        changePct: "+0.17%",
        indicators: {
          rsi: "49.8",
          macd: "0.08",
          sma20: "157.1",
          ema20: "157.3",
          bollinger: "U: 160.9 | L: 153.7",
          volume: "7.1M",
        },
      },
      {
        ticker: "AMGN",
        name: "Amgen Inc.",
        sector: "Health Care",
        price: "301.27",
        changePct: "+0.39%",
        indicators: {
          rsi: "51.2",
          macd: "0.15",
          sma20: "299.8",
          ema20: "300.2",
          bollinger: "U: 305.4 | L: 294.1",
          volume: "2.4M",
        },
      },
      {
        ticker: "XOM",
        name: "Exxon Mobil Corp.",
        sector: "Energy",
        price: "112.96",
        changePct: "-1.43%",
        indicators: {
          rsi: "42.7",
          macd: "-0.52",
          sma20: "114.9",
          ema20: "114.1",
          bollinger: "U: 118.6 | L: 110.7",
          volume: "15.2M",
        },
      },
    ],
  },

  nasdaq100: {
    label: "Nasdaq-100",
    indices: [
      { name: "S&P 500", value: "5,248.49", change: "+0.74%" },
      { name: "Dow 30", value: "39,781.37", change: "+0.21%" },
      { name: "Nasdaq", value: "16,442.20", change: "+1.18%" },
      { name: "VIX", value: "14.92", change: "-3.44%" },
    ],
    sectors: [
      { sector: "Information Technology", value: 2.08 },
      { sector: "Communication Services", value: 1.41 },
      { sector: "Consumer Discretionary", value: 1.12 },
      { sector: "Health Care", value: 0.29 },
      { sector: "Industrials", value: 0.14 },
      { sector: "Financials", value: -0.08 },
      { sector: "Consumer Staples", value: -0.21 },
      { sector: "Utilities", value: -0.37 },
      { sector: "Real Estate", value: -0.44 },
      { sector: "Materials", value: -0.58 },
      { sector: "Energy", value: -0.79 },
    ],
    tickers: [
      {
        ticker: "AAPL",
        name: "Apple Inc.",
        sector: "Information Technology",
        price: "173.42",
        changePct: "+1.24%",
        indicators: {
          rsi: "58.3",
          macd: "1.12",
          sma20: "171.8",
          ema20: "172.4",
          bollinger: "U: 176.8 | L: 167.4",
          volume: "48.2M",
        },
      },
      {
        ticker: "MSFT",
        name: "Microsoft Corp.",
        sector: "Information Technology",
        price: "427.13",
        changePct: "+0.88%",
        indicators: {
          rsi: "61.4",
          macd: "2.04",
          sma20: "421.9",
          ema20: "423.2",
          bollinger: "U: 432.1 | L: 413.7",
          volume: "22.6M",
        },
      },
      {
        ticker: "NVDA",
        name: "NVIDIA Corp.",
        sector: "Information Technology",
        price: "914.77",
        changePct: "+2.31%",
        indicators: {
          rsi: "66.9",
          macd: "5.22",
          sma20: "890.6",
          ema20: "898.1",
          bollinger: "U: 931.4 | L: 864.2",
          volume: "52.4M",
        },
      },
      {
        ticker: "GOOG",
        name: "Alphabet Inc.",
        sector: "Communication Services",
        price: "152.77",
        changePct: "+1.05%",
        indicators: {
          rsi: "57.1",
          macd: "0.83",
          sma20: "150.9",
          ema20: "151.6",
          bollinger: "U: 156.4 | L: 146.2",
          volume: "19.3M",
        },
      },
      {
        ticker: "AMZN",
        name: "Amazon.com Inc.",
        sector: "Consumer Discretionary",
        price: "181.35",
        changePct: "+0.92%",
        indicators: {
          rsi: "55.8",
          macd: "0.74",
          sma20: "178.1",
          ema20: "179.4",
          bollinger: "U: 185.6 | L: 171.8",
          volume: "31.7M",
        },
      },
      {
        ticker: "META",
        name: "Meta Platforms Inc.",
        sector: "Communication Services",
        price: "503.26",
        changePct: "+1.44%",
        indicators: {
          rsi: "63.2",
          macd: "2.12",
          sma20: "494.7",
          ema20: "497.5",
          bollinger: "U: 510.9 | L: 482.1",
          volume: "14.4M",
        },
      },
    ],
  },
};

function App() {
  const [selectedUniverse, setSelectedUniverse] = useState("sp500");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTicker, setSelectedTicker] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [animateBars, setAnimateBars] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  const currentMarket = marketData[selectedUniverse];

  useEffect(() => {
    setSearchTerm("");
    setSelectedTicker(null);
    setSelectedSector(null);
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

    return currentMarket.tickers.filter((stock) => {
      const term = searchTerm.toLowerCase();
      return (
        stock.ticker.toLowerCase().includes(term) ||
        stock.name.toLowerCase().includes(term)
      );
    });
  }, [searchTerm, currentMarket]);

  const handleTickerSelect = (stock) => {
    setSelectedTicker(stock);
    setSelectedSector(stock.sector);
    setSearchTerm(`${stock.ticker} - ${stock.name}`);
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
            S&P 500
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

      <section className="hero-panel">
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
                    className={`bar-fill ${isPositive ? "bar-positive" : "bar-negative"}`}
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
                  Price: <strong>${selectedTicker.price}</strong>
                </p>
                <p
                  className={`summary-line ${
                    selectedTicker.changePct.startsWith("-") ? "negative" : "positive"
                  }`}
                >
                  Change: <strong>{selectedTicker.changePct}</strong>
                </p>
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
              value={selectedTicker?.indicators.rsi ?? "--"}
            />
            <IndicatorCard
              label="MACD"
              value={selectedTicker?.indicators.macd ?? "--"}
            />
            <IndicatorCard
              label="SMA (20)"
              value={selectedTicker?.indicators.sma20 ?? "--"}
            />
            <IndicatorCard
              label="EMA (20)"
              value={selectedTicker?.indicators.ema20 ?? "--"}
            />
            <IndicatorCard
              label="Bollinger"
              value={selectedTicker?.indicators.bollinger ?? "--"}
            />
            <IndicatorCard
              label="Volume"
              value={selectedTicker?.indicators.volume ?? "--"}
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