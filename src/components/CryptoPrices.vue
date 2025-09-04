<template>
  <div class="crypto-prices">
    <h2>Live Cryptocurrency Prices</h2>
    <div v-if="loading" class="loading">Loading prices...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="price-grid">
      <div v-for="(price, symbol) in prices" :key="symbol" class="price-card">
        <h3>{{ getCryptoName(symbol) }}</h3>
        <p class="symbol">{{ getCryptoSymbol(symbol) }}</p>
        <p class="price">${{ price.toLocaleString() }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useCryptoStore } from '../stores/crypto'

const cryptoStore = useCryptoStore()
const { prices, loading, error } = storeToRefs(cryptoStore)

let intervalId: number | null = null

const getCryptoName = (symbol: string): string => {
  const names: Record<string, string> = {
    bitcoin: 'Bitcoin',
    ethereum: 'Ethereum',
    tether: 'Tether',
    solana: 'Solana'
  }
  return names[symbol] || symbol
}

const getCryptoSymbol = (symbol: string): string => {
  const symbols: Record<string, string> = {
    bitcoin: 'BTC',
    ethereum: 'ETH',
    tether: 'USDT',
    solana: 'SOL'
  }
  return symbols[symbol] || symbol.toUpperCase()
}

onMounted(() => {
  cryptoStore.fetchPrices()
  // Update prices every 30 seconds
  intervalId = setInterval(() => {
    cryptoStore.fetchPrices()
  }, 30000)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<style scoped>
.crypto-prices {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.loading, .error {
  text-align: center;
  padding: 2rem;
  font-size: 1.1rem;
}

.error {
  color: #e74c3c;
}

.price-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.price-card {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  border: 2px solid transparent;
  transition: border-color 0.3s;
}

.price-card:hover {
  border-color: #3498db;
}

.price-card h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.symbol {
  margin: 0;
  font-size: 0.9rem;
  color: #7f8c8d;
}

.price {
  margin: 0.5rem 0 0 0;
  font-size: 1.5rem;
  font-weight: bold;
  color: #27ae60;
}
</style>
