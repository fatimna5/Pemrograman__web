<<<<<<< HEAD
<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

// Format harga menjadi Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(harga)
}
</script>

<template>
  <section class="cart-page">

    <h1>Keranjang Belanja 🛒</h1>

    <!-- Jika keranjang kosong -->
    <div v-if="cart.items.length === 0" class="empty-cart">

      <h2>Keranjang Masih Kosong</h2>

      <p>Silakan pilih produk terlebih dahulu.</p>

      <RouterLink to="/" class="shop-button">
        Mulai Belanja
      </RouterLink>

    </div>

    <!-- Jika keranjang berisi produk -->
    <div v-else>

      <div
        v-for="item in cart.items"
        :key="item.id"
        class="cart-item"
      >

        <div class="cart-emoji">
          {{ item.emoji }}
        </div>

        <div class="cart-info">

          <h3>{{ item.name }}</h3>

          <p>{{ formatRupiah(item.price) }}</p>

          <p>
            Subtotal:
            {{ formatRupiah(item.price * item.quantity) }}
          </p>

        </div>

        <div class="quantity">

          <button @click="cart.decreaseQuantity(item.id)">
            -
          </button>

          <span>{{ item.quantity }}</span>

          <button @click="cart.increaseQuantity(item.id)">
            +
          </button>

        </div>

        <button
          class="delete-button"
          @click="cart.removeFromCart(item.id)"
        >
          Hapus
        </button>

      </div>

      <!-- Ringkasan belanja -->
      <div class="summary">

        <h3>Total Barang: {{ cart.totalItems }}</h3>

        <h2>
          Total Harga: {{ formatRupiah(cart.totalPrice) }}
        </h2>

        <button @click="cart.clearCart()">
          Kosongkan Keranjang
        </button>

      </div>

    </div>

  </section>
=======
<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

// Format harga menjadi Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(harga)
}
</script>

<template>
  <section class="cart-page">

    <h1>Keranjang Belanja 🛒</h1>

    <!-- Jika keranjang kosong -->
    <div v-if="cart.items.length === 0" class="empty-cart">

      <h2>Keranjang Masih Kosong</h2>

      <p>Silakan pilih produk terlebih dahulu.</p>

      <RouterLink to="/" class="shop-button">
        Mulai Belanja
      </RouterLink>

    </div>

    <!-- Jika keranjang berisi produk -->
    <div v-else>

      <div
        v-for="item in cart.items"
        :key="item.id"
        class="cart-item"
      >

        <div class="cart-emoji">
          {{ item.emoji }}
        </div>

        <div class="cart-info">

          <h3>{{ item.name }}</h3>

          <p>{{ formatRupiah(item.price) }}</p>

          <p>
            Subtotal:
            {{ formatRupiah(item.price * item.quantity) }}
          </p>

        </div>

        <div class="quantity">

          <button @click="cart.decreaseQuantity(item.id)">
            -
          </button>

          <span>{{ item.quantity }}</span>

          <button @click="cart.increaseQuantity(item.id)">
            +
          </button>

        </div>

        <button
          class="delete-button"
          @click="cart.removeFromCart(item.id)"
        >
          Hapus
        </button>

      </div>

      <!-- Ringkasan belanja -->
      <div class="summary">

        <h3>Total Barang: {{ cart.totalItems }}</h3>

        <h2>
          Total Harga: {{ formatRupiah(cart.totalPrice) }}
        </h2>

        <button @click="cart.clearCart()">
          Kosongkan Keranjang
        </button>

      </div>

    </div>

  </section>
>>>>>>> ad7fddf (Tugas7 dan Tugas9)
</template>