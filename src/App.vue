<template>
  <div id="app">
    <header>
      <h1>Crypto Exchange</h1>
    </header>

    <main>
      <CryptoPrices />
      <ExchangeForm />
      <ExchangeHistory />
    </main>
  </div>
</template>

<script setup lang="ts">
import CryptoPrices from './components/CryptoPrices.vue'
import ExchangeForm from './components/ExchangeForm.vue'
import ExchangeHistory from './components/ExchangeHistory.vue'
</script>

<style>
#app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Arial', sans-serif;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

h1 {
  color: #2c3e50;
  font-size: 2.5rem;
}

main {
  display: grid;
  gap: 2rem;
}
</style>
