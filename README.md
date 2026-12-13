<div align="center">

<img src="public/favicon.svg" alt="Logo Racik: empat ubin dapur" width="72" />

# Racik

**Buku resep digital: cari, saring, simpan, lalu catat hasil masakmu.**

![React 19](https://img.shields.io/badge/React-19-1F4D3A?logo=react&logoColor=white)
![React Router 8](https://img.shields.io/badge/React%20Router-8-1F4D3A?logo=reactrouter&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-1F4D3A?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-1F4D3A?logo=vite&logoColor=white)
![DummyJSON](https://img.shields.io/badge/API-DummyJSON-E8A317)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-17211D?logo=vercel&logoColor=white)

[**Buka aplikasi**](https://racik-resep.vercel.app) &nbsp;|&nbsp; [**Portfolio**][portfolio] &nbsp;|&nbsp; [**Kode sumber**](https://github.com/reyrayvha/racik-resep)

Tugas Pertemuan 8 Pengembangan Aplikasi Web: React Routing, State Management, Data Fetching, dan Application Architecture.

</div>

---

## Identitas

| | |
|---|---|
| **Nama** | M. Caesar Rayvha Ul Haque |
| **NIM** | 1247050130 |
| **Kampus** | UIN Sunan Gunung Djati Bandung, Semester 5 |
| **Mata kuliah** | Pengembangan Aplikasi Web |
| **Website pribadi** | [Portfolio M. Caesar Rayvha Ul Haque][portfolio] |
| **Aplikasi online** | https://racik-resep.vercel.app |

## Isi dapur

Racik mengambil 50 resep dari [DummyJSON Recipes API](https://dummyjson.com/docs/recipes) (gratis, tanpa API key). Di dalamnya:

- **Beranda** dengan pencarian cepat, ubin masakan per negara, dan tiga resep dengan rating tertinggi.
- **Daftar resep** dengan pencarian kata kunci, filter masakan, tingkat kesulitan, waktu makan, urutan, dan pagination. Semuanya tersimpan di URL, jadi link hasil pencarian bisa dibagikan.
- **Detail resep** di `/resep/:id`: fakta resep, bahan yang bisa dicentang, langkah memasak bernomor, tombol favorit, dan form catatan masak.
- **Koleksi**: tab favorit dan catatan di dalam satu layout bersarang.
- **Tema terang/gelap** yang diingat browser.

## Galeri

| Beranda | Detail resep |
|---|---|
| ![Beranda Racik dengan hero hijau basil dan ubin masakan](docs/screenshots/beranda.png) | ![Detail resep Classic Margherita Pizza](docs/screenshots/detail.png) |
| **Filter + sorting (URL: `?kategori=Italian&sort=nama-az`)** | **Pencarian `?q=chicken`** |
| ![Daftar resep masakan Italia diurutkan A-Z](docs/screenshots/daftar-filter.png) | ![Hasil pencarian chicken](docs/screenshots/pencarian.png) |

| HP: beranda (gelap) | HP: panel filter | HP: detail | HP: validasi form |
|---|---|---|---|
| ![Beranda di HP](docs/screenshots/hp-beranda.jpg) | ![Panel filter terbuka di HP](docs/screenshots/hp-filter.jpg) | ![Detail resep di HP](docs/screenshots/hp-detail.jpg) | ![Pesan error per kolom pada form catatan](docs/screenshots/form-validasi.jpg) |

| Loading (skeleton) | Error + coba lagi | Data kosong | ID tidak ditemukan |
|---|---|---|---|
| ![Skeleton saat memuat](docs/screenshots/loading.jpg) | ![Pesan gagal memuat dengan tombol Coba lagi](docs/screenshots/error-state.jpg) | ![Pencarian tanpa hasil](docs/screenshots/empty-state.png) | ![Resep dengan ID 9999 tidak ditemukan](docs/screenshots/not-found.png) |

## Peta route

```mermaid
flowchart TD
    root["/ — RootLayout<br/>header, footer, Outlet"]
    root --> home["index — HomePage"]
    root --> resep["resep"]
    resep --> list["index — RecipesPage<br/>?q, kategori, kesulitan, waktu, sort, page"]
    resep --> detail[":id — RecipeDetailPage<br/>dynamic route"]
    root --> koleksi["koleksi — CollectionLayout<br/>nested layout + Outlet"]
    koleksi --> kIndex["index — Navigate ke favorit"]
    koleksi --> fav["favorit — FavoritesPage"]
    koleksi --> notes["catatan — NotesPage"]
    root --> about["tentang — AboutPage"]
    root --> nf["* — NotFoundPage (404)"]

    classDef dyn fill:#E8A317,stroke:#7A5200,color:#241800
    classDef nest fill:#DCE7E0,stroke:#1F4D3A,color:#17211D
    class detail dyn
    class koleksi,root nest
```

## Alur data

```mermaid
flowchart LR
    api[("DummyJSON<br/>/recipes")]
    subgraph services["src/services"]
      http["http.ts<br/>getJson + ApiError"]
      rs["recipeService.ts"]
    end
    subgraph hooks["src/hooks"]
      uf["useFetch<br/>data, loading, error, reload"]
      ur["useRecipes / useRecipe"]
      uq["useRecipeQuery<br/>URL state"]
      un["useNoteForm<br/>form state"]
      ul["useLocalStorage"]
    end
    subgraph context["src/context"]
      tc["ThemeProvider"]
      cc["CollectionProvider<br/>favorit + catatan"]
    end
    pages["src/pages"]
    comps["src/components"]

    api --> http --> rs --> uf --> ur --> pages
    uq --> pages
    un --> comps
    ul --> tc & cc
    tc & cc --> pages & comps
    pages --> comps
```

## Peta ketentuan tugas

| Ketentuan dosen | Bukti di proyek |
|---|---|
| Minimal 3 halaman | Beranda, Resep, Detail, Koleksi (Favorit, Catatan), Tentang, 404: [`src/pages`](src/pages) |
| Client-side routing | `createBrowserRouter` + `RouterProvider`: [`src/router.tsx`](src/router.tsx), [`src/App.tsx`](src/App.tsx) |
| Dynamic route | `/resep/:id`: [`src/pages/RecipeDetailPage.tsx`](src/pages/RecipeDetailPage.tsx) |
| Nested route | `RootLayout` + `Outlet` dan `/koleksi/*`: [`RootLayout.tsx`](src/components/layout/RootLayout.tsx), [`CollectionLayout.tsx`](src/pages/CollectionLayout.tsx) |
| Navigasi tanpa reload | `Link`/`NavLink`: [`SiteHeader.tsx`](src/components/layout/SiteHeader.tsx), [`RecipeCard.tsx`](src/components/recipe/RecipeCard.tsx) |
| Local state | Menu HP, panel filter, centang bahan: [`SiteHeader.tsx`](src/components/layout/SiteHeader.tsx), [`RecipesPage.tsx`](src/pages/RecipesPage.tsx), [`RecipeDetailPage.tsx`](src/pages/RecipeDetailPage.tsx) |
| Global state (Context API) | [`ThemeProvider.tsx`](src/context/ThemeProvider.tsx), [`CollectionProvider.tsx`](src/context/CollectionProvider.tsx) |
| Server state | [`useFetch.ts`](src/hooks/useFetch.ts), [`useRecipes.ts`](src/hooks/useRecipes.ts) |
| URL state | `useSearchParams`: [`useRecipeQuery.ts`](src/hooks/useRecipeQuery.ts) |
| Form state | [`useNoteForm.ts`](src/hooks/useNoteForm.ts), [`NoteForm.tsx`](src/components/notes/NoteForm.tsx) |
| Fetch dari public API | `fetch` bawaan: [`src/services/http.ts`](src/services/http.ts) |
| Loading / error / empty | [`Skeleton.tsx`](src/components/ui/Skeleton.tsx), [`StatusMessage.tsx`](src/components/ui/StatusMessage.tsx) |
| API di folder services | [`src/services`](src/services) |
| Search, filter, sorting, pagination | [`recipeQuery.ts`](src/utils/recipeQuery.ts), [`FilterBar.tsx`](src/components/recipe/FilterBar.tsx), [`Pagination.tsx`](src/components/ui/Pagination.tsx) |
| Detail berdasarkan ID di URL | [`RecipeDetailPage.tsx`](src/pages/RecipeDetailPage.tsx) (ID salah tampil "Resep tidak ditemukan") |
| Form + validasi + pesan error | Wajib diisi dan panjang minimum, tombol nonaktif selama tidak valid: [`useNoteForm.ts`](src/hooks/useNoteForm.ts) |
| Minimal 5 reusable components | 17 komponen di [`src/components`](src/components) |
| Minimal 1 custom hook | 11 custom hook di [`src/hooks`](src/hooks) |
| Folder components, pages, hooks, services, context | Lihat [struktur folder](#struktur-folder) |
| Publikasi di website pribadi | [Portfolio][portfolio] dan https://racik-resep.vercel.app |

## Cara kerjanya

### Routing

Semua route didaftarkan di [`src/router.tsx`](src/router.tsx). `RootLayout` menjadi induk semua halaman dan merender halaman anak lewat `<Outlet />`, sehingga header dan footer tidak ikut dimuat ulang. `/resep/:id` membaca ID dengan `useParams`. ID yang bukan angka tidak memicu permintaan, dan ID yang tidak ada (API membalas 404) menampilkan pesan "Resep tidak ditemukan". `/koleksi` adalah layout bersarang dengan tab Favorit dan Catatan. Di Vercel, [`vercel.json`](vercel.json) mengarahkan semua path ke `index.html` supaya refresh di `/resep/1` tidak 404.

### State

| Jenis | Dipakai untuk | Tempat |
|---|---|---|
| Local | Menu HP, panel filter, centang bahan | `useState` di komponen |
| Global | Tema, resep favorit, catatan masak | Context API + localStorage |
| Server | Daftar resep, detail, pilihan filter | `useFetch` |
| URL | `q`, `kategori`, `kesulitan`, `waktu`, `sort`, `page` | `useSearchParams` |
| Form | Judul, nilai, isi catatan | `useNoteForm` (controlled components) |

Setiap perubahan filter membuat entri history baru, sehingga tombol back/forward mengembalikan filter sebelumnya. Bila `page` di URL melebihi jumlah halaman, URL dikoreksi dengan `replace` tanpa menambah history.

### Data fetching

`getJson` di [`http.ts`](src/services/http.ts) memanggil `fetch`, mengecek `response.ok`, dan mengubah kegagalan jaringan atau kode HTTP menjadi `ApiError` dengan pesan berbahasa Indonesia. [`recipeService.ts`](src/services/recipeService.ts) berisi fungsi per endpoint. Pencarian kata kunci memakai `/recipes/search`, sementara filter dan sorting dikerjakan di sisi klien oleh fungsi murni di [`recipeQuery.ts`](src/utils/recipeQuery.ts).

### Custom hooks

- `useFetch(key, fetcher)` mengembalikan `{ data, loading, error, reload }`. Setiap permintaan memakai `AbortController`, dan `loading` diturunkan dari `key`, jadi data resep lama tidak pernah tampil di halaman resep baru.
- `useRecipes`, `useRecipe`, `useTopRecipes`, dan `useRecipeFacets` membungkus service.
- `useRecipeQuery` membaca dan menulis filter di URL.
- `useNoteForm` menangani nilai form, field yang sudah disentuh, dan validasi.
- `useLocalStorage` menyimpan data, memvalidasi bentuknya, dan menyinkronkan antartab.
- `useTheme`, `useCollection`, dan `useDocumentTitle` menyediakan akses context dan judul tab.

### Struktur folder

```text
src/
├── components/     tampilan yang bisa dipakai ulang
│   ├── layout/     RootLayout, SiteHeader, SiteFooter, ThemeToggle
│   ├── notes/      NoteForm, NoteCard
│   ├── recipe/     RecipeCard, RecipeGrid, FilterBar, CuisineTiles, FavoriteButton
│   └── ui/         SearchBar, SelectField, Pagination, Skeleton, StatusMessage, Icon
├── config/         identitas pembuat dan tautan
├── context/        ThemeContext/Provider, CollectionContext/Provider
├── hooks/          useFetch, useRecipes, useRecipeQuery, useNoteForm, useLocalStorage, ...
├── pages/          satu file per halaman/route
├── services/       http.ts dan recipeService.ts (satu-satunya tempat fetch)
├── styles/         global.css (token warna, tipografi, layout)
├── types/          tipe data resep
├── utils/          filter, sorting, pagination, label bahasa Indonesia
├── router.tsx      peta route
└── main.tsx        titik masuk
```

Tampilan ada di `components` dan `pages`, logika aplikasi di `hooks`, `context`, dan `utils`, sedangkan akses API hanya ada di `services`.

## Menjalankan di komputer

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/reyrayvha/racik-resep.git
cd racik-resep
npm install
npm run dev
```

Buka http://localhost:5173. Aplikasi ini tidak memerlukan API key atau file `.env`.

| Script | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan Vite |
| `npm run build` | Cek tipe dengan TypeScript lalu build ke `dist/` |
| `npm run preview` | Menyajikan hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan oxlint |

## Desain

Palet basil (`#1F4D3A`), enamel (`#F6F9F7`), sage (`#DCE7E0`), dan saffron (`#E8A317`) terinspirasi dari ubin dapur. Judul memakai Bricolage Grotesque dan isi memakai Atkinson Hyperlegible, keduanya di-host sendiri lewat Fontsource. Kontras teks memenuhi WCAG AA di kedua tema, fokus keyboard selalu terlihat, ada tautan "Langsung ke konten", dan animasi mengikuti `prefers-reduced-motion`.

---

<div align="center">

Dibuat oleh M. Caesar Rayvha Ul Haque. Lihat karya lain di [portfolio saya][portfolio].

</div>

<!--
  URL portfolio hanya ditulis di baris paling bawah ini.
  Semua tautan portfolio di atas memakai [teks][portfolio],
  jadi bila alamat portfolio berganti, cukup ubah satu baris di bawah.
-->
[portfolio]: https://portfolio-reyrayvha.vercel.app/
