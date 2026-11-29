
import { Hono } from 'hono'

const app = new Hono()

type Inventaris = {
  id: number
  nama: string
  kategori: string
  kondisi: string
  jumlah: number
  lokasi: string
}

let inventaris: Inventaris[] = [
  {
    id: 1,
    nama: 'Komputer',
    kategori: 'Elektronik',
    kondisi: 'Baik',
    jumlah: 20,
    lokasi: 'Lab Komputer'
  },
  {
    id: 2,
    nama: 'Proyektor',
    kategori: 'Elektronik',
    kondisi: 'Baik',
    jumlah: 5,
    lokasi: 'Lab Multimedia'
  },
  {
    id: 3,
    nama: 'Switch',
    kategori: 'Jaringan',
    kondisi: 'Baik',
    jumlah: 8,
    lokasi: 'Lab Jaringan'
  },
  {
    id: 4,
    nama: 'Router',
    kategori: 'Jaringan',
    kondisi: 'Baik',
    jumlah: 6,
    lokasi: 'Lab Jaringan'
  }
]

function validasiData(body: any): boolean {
  return (
    body !== null &&
    typeof body === 'object' &&
    typeof body.nama === 'string' &&
    body.nama.trim() !== '' &&
    typeof body.kategori === 'string' &&
    body.kategori.trim() !== '' &&
    typeof body.kondisi === 'string' &&
    body.kondisi.trim() !== '' &&
    Number.isInteger(body.jumlah) &&
    body.jumlah >= 0 &&
    typeof body.lokasi === 'string' &&
    body.lokasi.trim() !== ''
  )
}

app.get('/', (c) => {
  return c.json({
    message: 'API Inventaris Laboratorium',
    status: 'Server berjalan'
  })
})

app.get('/api/inventaris', (c) => {
  return c.json({
    message: 'Daftar inventaris laboratorium',
    total: inventaris.length,
    data: inventaris
  })
})

app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({
      message: 'ID tidak valid'
    }, 400)
  }

  const barang = inventaris.find(
    (item) => item.id === id
  )

  if (!barang) {
    return c.json({
      message: 'Barang tidak ditemukan'
    }, 404)
  }

  return c.json({
    message: 'Detail inventaris ditemukan',
    data: barang
  })
})

app.post('/api/inventaris', async (c) => {
  let body: any

  try {
    body = await c.req.json()
  } catch {
    return c.json({
      message: 'Format JSON tidak valid'
    }, 400)
  }

  if (!validasiData(body)) {
    return c.json({
      message: 'Data inventaris tidak lengkap atau tidak valid',
      contoh: {
        nama: 'Laptop',
        kategori: 'Elektronik',
        kondisi: 'Baik',
        jumlah: 10,
        lokasi: 'Lab Komputer'
      }
    }, 400)
  }

  const idBaru = Math.max(
    0,
    ...inventaris.map((item) => item.id)
  ) + 1

  const barangBaru: Inventaris = {
    id: idBaru,
    nama: body.nama.trim(),
    kategori: body.kategori.trim(),
    kondisi: body.kondisi.trim(),
    jumlah: body.jumlah,
    lokasi: body.lokasi.trim()
  }

  inventaris.push(barangBaru)

  return c.json({
    message: 'Inventaris berhasil ditambahkan',
    data: barangBaru
  }, 201)
})


app.put('/api/inventaris/:id', async (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({
      message: 'ID tidak valid'
    }, 400)
  }

  const index = inventaris.findIndex(
    (item) => item.id === id
  )

  if (index === -1) {
    return c.json({
      message: 'Barang tidak ditemukan'
    }, 404)
  }

  let body: any

  try {
    body = await c.req.json()
  } catch {
    return c.json({
      message: 'Format JSON tidak valid'
    }, 400)
  }

  if (!validasiData(body)) {
    return c.json({
      message: 'Data inventaris tidak lengkap atau tidak valid'
    }, 400)
  }

  inventaris[index] = {
    id,
    nama: body.nama.trim(),
    kategori: body.kategori.trim(),
    kondisi: body.kondisi.trim(),
    jumlah: body.jumlah,
    lokasi: body.lokasi.trim()
  }

  return c.json({
    message: 'Inventaris berhasil diperbarui',
    data: inventaris[index]
  })
})


app.delete('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({
      message: 'ID tidak valid'
    }, 400)
  }

  const index = inventaris.findIndex(
    (item) => item.id === id
  )

  if (index === -1) {
    return c.json({
      message: 'Barang tidak ditemukan'
    }, 404)
  }

  const barangDihapus = inventaris[index]

  inventaris.splice(index, 1)

  return c.json({
    message: 'Inventaris berhasil dihapus',
    data: barangDihapus
  })
})

export default app