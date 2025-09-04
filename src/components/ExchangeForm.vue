<template>
  <div class="exchange-form">
    <h2>Currency Exchange</h2>
    <form @submit.prevent="handleExchange">
      <div class="form-group">
        <label for="from-currency">From:</label>
        <select id="from-currency" v-model="fromCurrency" required>
          <option value="">Select currency</option>
          <option v-for="currency in currencies" :key="currency" :value="currency">
            {{ getCurrencyDisplayName(currency) }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label for="amount">Amount:</label>
        <input
          id="amount"
          type="number"
          v-model.number="amount"
          min="0.0001"
          step="0.0001"
          required
          placeholder="0.0000"
        />
      </div>

      <div class="form-group">
        <label for="to-currency">To:</label>
        <select id="to-currency" v-model="toCurrency" required>
          <option value="">Select currency</option>
          <option v-for="currency in currencies" :key="currency" :value="currency">
            {{ getCurrencyDisplayName(currency) }}
          </option>
        </select>
      </div>

      <div v-if="equivalentAmount" class="equivalent-amount">
        <strong>You will receive: {{ equivalentAmount.toFixed(6) }} {{ getCurrencyDisplayName(toCurrency) }}</strong>
      </div>

      <button type="submit" :disabled="!canExchange">
        Exchange
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useCryptoStore } from '../stores/crypto'

const cryptoStore = useCryptoStore()
const { prices } = storeToRefs(cryptoStore)

const fromCurrency = ref('')
const toCurrency = ref('')
const amount = ref<number | null>(null)

const currencies = ['bitcoin', 'ethereum', 'tether', 'solana']

const getCurrencyDisplayName = (currency: string): string => {
  const names: Record<string, string> = {
    bitcoin: 'Bitcoin (BTC)',
    ethereum: 'Ethereum (ETH)',
    tether: 'Tether (USDT)',
    solana: 'Solana (SOL)'
  }
  return names[currency] || currency
}

const equivalentAmount = computed(() => {
  if (!fromCurrency.value || !toCurrency.value || !amount.value || !prices.value) {
    return null
  }

  const fromPrice = prices.value[fromCurrency.value]
  const toPrice = prices.value[toCurrency.value]

  if (!fromPrice || !toPrice) return null

  return (amount.value * fromPrice) / toPrice
})

const canExchange = computed(() => {
  return fromCurrency.value &&
         toCurrency.value &&
         amount.value &&
         amount.value > 0 &&
         fromCurrency.value !== toCurrency.value &&
         equivalentAmount.value !== null
})

const handleExchange = () => {
  if (!canExchange.value || !equivalentAmount.value) return

  const exchange = {
    id: Date.now().toString(),
    fromCurrency: fromCurrency.value,
    toCurrency: toCurrency.value,
    fromAmount: amount.value!,
    toAmount: equivalentAmount.value,
    timestamp: new Date(),
    rate: prices.value![fromCurrency.value] / prices.value![toCurrency.value]
  }

  cryptoStore.addExchange(exchange)

  // Reset form
  fromCurrency.value = ''
  toCurrency.value = ''
  amount.value = null
}
</script>

<style scoped>
.exchange-form {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #2c3e50;
}

select, input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

select:focus, input:focus {
  outline: none;
  border-color: #3498db;
}

.equivalent-amount {
  background: #e8f5e8;
  padding: 1rem;
  border-radius: 4px;
  margin: 1rem 0;
  text-align: center;
  color: #27ae60;
}

button {
  width: 100%;
  padding: 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover:not(:disabled) {
  background: #2980b9;
}

button:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
}
</style>
