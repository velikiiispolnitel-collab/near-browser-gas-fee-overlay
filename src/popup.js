const NEAR_RPC = 'https://rpc.mainnet.near.org';

async function updateGas() {
  try {
    const res = await fetch(NEAR_RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0', id: 'gas-popup', method: 'gas_price', params: [null]
      })
    });
    const data = await res.json();
    const price = data?.result?.gas_price;
    if (price) {
      const n = Number(BigInt(price)) / 1e24;
      document.getElementById('gas-value').textContent = n >= 0.001 ? n.toFixed(6) + ' NEAR' : (n * 1000).toFixed(4) + ' mNEAR';
    }
  } catch (e) {
    document.getElementById('gas-value').textContent = 'Error';
  }
}

updateGas();
document.getElementById('refresh-btn').addEventListener('click', updateGas);
