<<<<<<< HEAD
<script setup>
import { useCartStore } from '../stores/cart'

defineProps({
  product: Object
})

const cart = useCartStore()

function formatRupiah(harga) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(harga)
}
</script>

<template>
  <div class="product-card">

    <div class="product-image">
      {{ product.emoji }}
    </div>

    <div class="product-info">
      <span class="category">
        {{ product.category }}
      </span>

      <h3>{{ product.name }}</h3>

      <p>{{ product.description }}</p>

      <h4>{{ formatRupiah(product.price) }}</h4>

      <button @click="cart.addToCart(product)">
        + Beli Sekarang
      </button>
    </div>

  </div>
=======
<script setup>
import { useCartStore } from '../stores/cart'

defineProps({
  product: Object
})

const cart = useCartStore()

function formatRupiah(harga) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(harga)
}
</script>

<template>
  <div class="product-card">

    <div class="product-image">
      {{ product.emoji }}
    </div>

    <div class="product-info">
      <span class="category">
        {{ product.category }}
      </span>

      <h3>{{ product.name }}</h3>

      <p>{{ product.description }}</p>

      <h4>{{ formatRupiah(product.price) }}</h4>

      <button @click="cart.addToCart(product)">
        + Beli Sekarang
      </button>
    </div>

  </div>
>>>>>>> ad7fddf (Tugas7 dan Tugas9)
</template>