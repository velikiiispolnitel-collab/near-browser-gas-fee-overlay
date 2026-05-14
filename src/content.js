const NEAR_RPC = 'https://rpc.mainnet.near.org';
let overlay = null;

async function fetchGasPrice() {
  try {
    const res = await fetch(NEAR_RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0', id: 'gas-overlay', method: 'gas_price', params: [null]
      })
    });
    const data = await res.json();
    return data?.result?.gas_price;
  } catch (e) {
    return null;
  }
}

function formatGas(yocto) {
  const n = Number(BigInt(yocto)) / 1e24;
  if (n >= 0.001) return `${n.toFixed(6)} NEAR`;
  return `${(n * 1000).toFixed(4)} mNEAR`;
}

function getGasClass(yocto) {
  const n = Number(BigInt(yocto)) / 1e24;
  if (n < 0.0001) return 'low';
  if (n < 0.001) return 'medium';
  return 'high';
}

function createOverlay(gasPrice) {
  if (overlay) overlay.remove();
  
  const div = document.createElement('div');
  div.id = 'near-gas-overlay';
  
  const gasClass = getGasClass(gasPrice);
  const now = new Date().toLocaleTimeString();
  
  div.innerHTML = `
    <button class="gas-close" title="Close">×</button>
    <div class="gas-header">
      <h3>⛽ NEAR Gas</h3>
    </div>
    <div class="gas-row">
      <span class="gas-label">Current</span>
      <span class="gas-value ${gasClass}">${formatGas(gasPrice)}</span>
    </div>
    <div class="gas-row">
      <span class="gas-label">Transfer</span>
      <span class="gas-value">~${formatGas(gasPrice)}</span>
    </div>
    <div class="gas-row">
      <span class="gas-label">Contract Call</span>
      <span class="gas-value">~${formatGas(String(BigInt(gasPrice) * 3n))}</span>
    </div>
    <div class="gas-timestamp">Updated: ${now}</div>
  `;
  
  div.querySelector('.gas-close').addEventListener('click', () => {
    div.style.opacity = '0';
    setTimeout(() => div.remove(), 300);
  });
  
  document.body.appendChild(div);
  overlay = div;
}

async function init() {
  const gasPrice = await fetchGasPrice();
  if (gasPrice) {
    createOverlay(gasPrice);
    // Refresh every 30 seconds
    setInterval(async () => {
      const newPrice = await fetchGasPrice();
      if (newPrice) createOverlay(newPrice);
    }, 30000);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
