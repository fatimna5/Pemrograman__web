<script setup>
import { ref, computed } from 'vue'

// Menyimpan input pengguna
const judul = ref('')
const kategori = ref('Fiksi')
const selesaiDibaca = ref(false)

// Menyimpan daftar buku
const daftarBuku = ref([])

// Menambahkan buku
function tambahBuku() {
  if (judul.value.trim() === '') {
    alert('Judul buku harus diisi!')
    return
  }

  daftarBuku.value.push({
    id: Date.now(),
    judul: judul.value,
    kategori: kategori.value,
    selesai: selesaiDibaca.value
  })

  // Mengosongkan form
  judul.value = ''
  kategori.value = 'Fiksi'
  selesaiDibaca.value = false
}

// Menghitung buku yang selesai dibaca
const jumlahSelesai = computed(() => {
  return daftarBuku.value.filter(buku => buku.selesai).length
})
</script>

<template>
  <div class="container">
    <h1>📚 Buku Catatan</h1>
    <p class="deskripsi">Catat dan pantau daftar bacaanmu.</p>

    <!-- Form input buku -->
    <form @submit.prevent="tambahBuku">
      <label>Judul Buku</label>
      <input
        v-model="judul"
        type="text"
        placeholder="Masukkan judul buku..."
      />

      <label>Kategori Buku</label>
      <select v-model="kategori">
        <option>Fiksi</option>
        <option>Non-Fiksi</option>
        <option>Pendidikan</option>
        <option>Teknologi</option>
        <option>Novel</option>
      </select>

      <label class="checkbox">
        <input type="checkbox" v-model="selesaiDibaca" />
        Sudah selesai dibaca
      </label>

      <button type="submit">Tambah Buku</button>
    </form>

    <!-- Jumlah buku selesai -->
    <div class="hasil">
      <h3>Statistik Membaca</h3>
      <p>
        Buku selesai dibaca:
        <strong>{{ jumlahSelesai }}</strong>
        dari {{ daftarBuku.length }} buku
      </p>
    </div>

    <!-- Daftar buku menggunakan v-for -->
    <h2>Daftar Buku</h2>

    <div v-if="daftarBuku.length === 0" class="kosong">
      Belum ada buku yang ditambahkan.
    </div>

    <div
      v-for="buku in daftarBuku"
      :key="buku.id"
      class="buku"
    >
      <div>
        <h3>{{ buku.judul }}</h3>
        <p>Kategori: {{ buku.kategori }}</p>
        <span :class="buku.selesai ? 'selesai' : 'belum'">
          {{ buku.selesai ? 'Sudah dibaca' : 'Belum selesai' }}
        </span>
      </div>

      <label class="checkbox">
        <input type="checkbox" v-model="buku.selesai" />
        Selesai
      </label>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 650px;
  margin: 30px auto;
  padding: 25px;
  font-family: Arial, sans-serif;
  background: white;
  border-radius: 15px;
  color: #263248;
}

body {
  background: #f1f5f9;
}

h1 {
  color: #2563eb;
}

.deskripsi {
  color: #64748b;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 25px;
}

input[type="text"], select {
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

.checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
}

button {
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.hasil {
  background: #eff6ff;
  padding: 15px;
  margin: 25px 0;
  border-radius: 10px;
}

.buku {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 15px;
  margin: 12px 0;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}

.buku h3 {
  margin: 0 0 8px;
}

.selesai {
  color: green;
}

.belum {
  color: #d97706;
}

.kosong {
  color: #64748b;
  padding: 15px;
}
</style>