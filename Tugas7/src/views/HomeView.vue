<<<<<<< HEAD
<script setup>
import ProductCard from '../components/ProductCard.vue'

const products = [
  {
    id: 1,
    name: 'Blouse',
    price: 230000,
    image: 'https://placehold.co/300x200?text=Blouse'
  },
  {
    id: 2,
    name: 'Loose Pants',
    price: 150000,
    image: 'https://placehold.co/300x200?text=Loose Pants'
  },
  {
    id: 3,
    name: 'High Heels',
    price: 210000,
    image: 'https://placehold.co/300x200?text=High heels'
  },
  {
   id: 3,
    name: 'Sling Bag',
    price: 100000,
    image: 'https://placehold.co/300x200?text=High heels'
  }
]
</script>

<template>
  <section class="home">
    <h1> Fame Wardrobe</h1>
    <p>Temukan produk favoritmu!</p>

    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
=======
<script setup>
import ProductCard from '../components/ProductCard.vue'

const products = [
  {
    id: 1,
    name: 'Blouse',
    price: 230000,
    image: 'https://placehold.co/300x200?text=Blouse'
  },
  {
    id: 2,
    name: 'Loose Pants',
    price: 150000,
    image: 'https://placehold.co/300x200?text=Loose Pants'
  },
  {
    id: 3,
    name: 'High Heels',
    price: 210000,
    image: 'https://placehold.co/300x200?text=High heels'
  },
  {
   id: 3,
    name: 'Sling Bag',
    price: 100000,
    image: 'https://placehold.co/300x200?text=High heels'
  }
]
</script>

<template>
  <section class="home">
    <h1> Fame Wardrobe</h1>
    <p>Temukan produk favoritmu!</p>

    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
>>>>>>> ad7fddf (Tugas7 dan Tugas9)
</template>