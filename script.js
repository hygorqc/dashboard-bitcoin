const apiUrl =
  "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7";

const showBtcPrice = document.getElementById("crypto-price");
const showBtcChange = document.getElementById("crypto-change");
const period = document.getElementById("period");

period.addEventListener("change", (e) => {
  const selectedPeriod = e.target.value;
  console.log(selectedPeriod);
  getBitcoinData(selectedPeriod);
});

const bitcoinData = {
  price: 0,
  change: 0,
};

const durationCache = 60000; // 1 minuto

function updateInfos(btcPrice, btcChange, period) {
  showBtcPrice.textContent = btcPrice.toFixed(2);
  showBtcChange.textContent = `Variação em ${period} dias: ${btcChange.toFixed(
    2
  )} %`;
  bitcoinData.price = btcPrice;
  bitcoinData.change = btcChange;
  document.querySelector(`option[value='${period}']`).selected = true;

  if (btcChange > 0) {
    showBtcChange.classList.add("positive");
  } else {
    showBtcChange.classList.add("negative");
  }
}

async function getBitcoinData(period) {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false"
  );
  const data = await response.json();
  if (data.market_data) {
    bitcoinData.price = data.market_data.current_price.usd;
    bitcoinData.change = data.market_data[`price_change_percentage_${period}d`];
    console.log(bitcoinData.change);
    showBtcPrice.textContent = bitcoinData.price.toFixed(2);
    showBtcChange.textContent = bitcoinData.change.toFixed(2) + " %";
  }
  updateInfos(bitcoinData.price, bitcoinData.change, period);
  saveCacheData();
}

function saveCacheData() {
  const periodo = period.value;
  const cacheData = {
    price: bitcoinData.price,
    change: bitcoinData.change,
    time: new Date().getTime(),
    period: periodo,
  };
  localStorage.setItem("bitcoinData", JSON.stringify(cacheData));
}

function getFromCacheData() {
  const cacheData = localStorage.getItem("bitcoinData");
  if (cacheData) {
    const cacheDataObject = JSON.parse(cacheData);
    const currentTime = new Date().getTime();
    const cacheTime = cacheDataObject.time;
    console.log(currentTime - cacheTime, durationCache);
    if (currentTime - cacheTime > durationCache) {
      console.log("Cache expirado");
      localStorage.removeItem("bitcoinData");
      getBitcoinData(7);
    } else {
      updateInfos(
        cacheDataObject.price,
        cacheDataObject.change,
        cacheDataObject.period
      );
    }
  }
}

getFromCacheData();
