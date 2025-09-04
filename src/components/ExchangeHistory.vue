<template>
  <div class="exchange-history">
    <h2>Exchange History</h2>
    <div v-if="exchangeHistory.length === 0" class="no-history">
      No exchanges yet. Make your first exchange above!
    </div>
    <div v-else class="history-list">
      <div v-for="exchange in exchangeHistory" :key="exchange.id" class="history-item">
        <div class="exchange-info">
          <div class="currencies">
            <span class="from">{{ exchange.fromAmount.toFixed(6) }} {{ getCurrencySymbol(exchange.fromCurrency) }}</span>
            <span class="arrow">→</span>
            <span class="to">{{ exchange.toAmount.toFixed(6) }} {{ getCurrencySymbol(exchange.toCurrency) }}</span>
          </div>
          <div class="details">
            <span class="rate">Rate: {{ exchange.rate.toFixed(6) }}</span>
            <span class="timestamp">{{ formatDate(exchange.timestamp) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCryptoStore } from '../stores/crypto'

const cryptoStore = useCryptoStore()
const { exchangeHistory } = storeToRefs(cryptoStore)

const getCurrencySymbol = (currency: string): string => {
  const symbols: Record<string, string> = {
    bitcoin: 'BTC',
    ethereum: 'ETH',
    tether: 'USDT',
    solana: 'SOL'
  }
  return symbols[currency] || currency.toUpperCase()
}

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}
</script>

<style scoped>
.exchange-history {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.no-history {
  text-align: center;
  padding: 2rem;
  color: #7f8c8d;
  font-style: italic;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.history-item {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  border-left: 4px solid #3498db;
}

.exchange-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.currencies {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: bold;
}

.from {
  color: #e74c3c;
}

.arrow {
  color: #3498db;
  font-weight: bold;
}

.to {
  color: #27ae60;
}

.details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
  font-size: 0.9rem;
  color: #7f8c8d;
}

.rate {
  font-family: monospace;
}

@media (max-width: 600px) {
  .exchange-info {
    flex-direction: column;
    align-items: flex-start;
  }

  .details {
    align-items: flex-start;
  }
}
</style>
