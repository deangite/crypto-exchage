import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Exchange {
  id: string
  fromCurrency: string
  toCurrency: string
  fromAmount: number
  toAmount: number
  timestamp: Date
  rate: number
}

export interface CryptoPrices {
  bitcoin: number
  ethereum: number
  tether: number
  solana: number
}

export const useCryptoStore = defineStore('crypto', () => {
  // State
  const prices = ref<CryptoPrices | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const exchangeHistory = ref<Exchange[]>([])

  // Load exchange history from localStorage on initialization
  const loadExchangeHistory = () => {
    try {
      const stored = localStorage.getItem('crypto-exchange-history')
      if (stored) {
        const parsed = JSON.parse(stored)
        exchangeHistory.value = parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }))
      }
    } catch (err) {
      console.error('Failed to load exchange history:', err)
    }
  }

  // Save exchange history to localStorage
  const saveExchangeHistory = () => {
    try {
      localStorage.setItem('crypto-exchange-history', JSON.stringify(exchangeHistory.value))
    } catch (err) {
      console.error('Failed to save exchange history:', err)
    }
  }

  // Actions
  const fetchPrices = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,solana&vs_currencies=usd'
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      prices.value = {
        bitcoin: data.bitcoin?.usd || 0,
        ethereum: data.ethereum?.usd || 0,
        tether: data.tether?.usd || 0,
        solana: data.solana?.usd || 0
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch prices'
      console.error('Error fetching crypto prices:', err)
    } finally {
      loading.value = false
    }
  }

  const addExchange = (exchange: Exchange) => {
    exchangeHistory.value.unshift(exchange) // Add to beginning of array
    saveExchangeHistory()
  }

  const clearHistory = () => {
    exchangeHistory.value = []
    localStorage.removeItem('crypto-exchange-history')
  }

  // Getters
  const sortedExchangeHistory = computed(() => {
    return [...exchangeHistory.value].sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  })

  // Initialize
  loadExchangeHistory()

  return {
    // State
    prices,
    loading,
    error,
    exchangeHistory: sortedExchangeHistory,

    // Actions
    fetchPrices,
    addExchange,
    clearHistory
  }
})
