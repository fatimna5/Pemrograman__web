<script setup>
import { useCartStore } from './stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="app">

    <!-- Navbar -->
    <header class="navbar">

      <RouterLink to="/" class="brand">
         MINI SHOP
      </RouterLink>

      <nav>
        <RouterLink to="/">
          Beranda
        </RouterLink>

        <RouterLink to="/cart">
          Keranjang ({{ cart.totalItems }})
        </RouterLink>
      </nav>

    </header>

    <!-- Halaman utama -->
    <main class="container">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer>
      <p>Mini Shop | Projek Praktikum Vue.js </p>
      <p>Belanja Mudah dan Praktis</p>
    </footer>

  </div>
</template>