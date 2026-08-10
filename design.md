Ini adalah berkas **`design.md`** yang disusun berdasarkan analisis visual dari tampilan antarmuka pada gambar. Dokumen ini dapat kamu gunakan sebagai acuan *UI/UX Design* dan pengembangan *frontend*.

---

# 📐 Design Specification: Confession Web App (`To You Crush 💘`)

Dokumen spesifikasi desain antarmuka (*UI Specification*) untuk halaman *interactive confession card*.

---

## 🎨 1. Palette Warna & Tema (Color System)

| Elemen | Kode Warna (HEX) | Deskripsi Visual |
| --- | --- | --- |
| **Page Background** | `#FFF0F3` | Krem keemasan / *light blush pink* dengan pola hati |
| **Card Background** | `#FFFFFF` | Putih bersih (*Clean white*) dengan *drop shadow* lembut |
| **Primary Accent** | `#D90429` / `#E63556` | Merah *crimson* untuk judul utama, *border*, dan tombol submit |
| **Text Primary** | `#2B2B2B` | Abu-abu gelap (*dark charcoal*) untuk keterbacaan teks utama |
| **Input Border** | `#C8B6B6` | Abu-abu ke merah-mudaan tipis untuk *outline input box* |

---

## 🔤 2. Tipografi (Typography)

* **Font Family Utama**: `'Poppins'`, `'Nunito'`, atau `'Segoe UI'`, sans-serif.
* **Judul Utama (`Please Enter Your Name`)**:
* **Size**: `1.5rem` (24px)
* **Weight**: Bold (700)
* **Color**: Primary Accent (`#D90429`)
* **Alignment**: Center


* **Teks Isi / Pesan**:
* **Size**: `0.95rem` (15px)
* **Weight**: Regular (400) / Medium (500)
* **Line Height**: `1.6`
* **Color**: Text Primary (`#2B2B2B`)
* **Alignment**: Left



---

## 🧩 3. Komponen & Tata Letak (Layout Structure)

### 3.1. Main Layout Structure

* **Viewport**: Full screen (`100vh`, `100vw`).
* **Container**: Flexbox / Grid (Centered vertically & horizontally).
* **Background**: Pattern gambar hati berulang (*tiled heart pattern*) pada latarnya.

### 3.2. Floating Card (`.card-container`)

* **Width**: Max `400px` - `420px` (Responsive).
* **Padding**: `32px 24px`.
* **Border Radius**: `16px`.
* **Box Shadow**: `0 12px 32px rgba(0, 0, 0, 0.08)`.
* **Background**: Solid White (`#FFFFFF`).

### 3.3. Input Section (`Form`)

1. **Title**: `"Please Enter Your Name"`
2. **Emoji Icon**: 😟 / 🥺 (Centered di bawah judul).
3. **Input Field**:
* **Shape**: Pill-shaped (`border-radius: 25px`).
* **Text Alignment**: Center.
* **Border**: `1.5px solid #C8B6B6`.
* **Padding**: `10px 16px`.
* **Placeholder / Value**: *"Erika"*


4. **Submit Button**:
* **Shape**: Rounded Rectangle (`border-radius: 8px`).
* **Background**: `#D90429` (Solid Red).
* **Text Color**: `#FFFFFF` (Bold).
* **Width**: `100%` (Full width).
* **Padding**: `12px`.



### 3.4. Content Section (`Text Message`)

* **Teks Baris 1**:
> *"Hey, My heart has been whispering something to me, and I think it's finally time to tell you...... (>_<..)"*


* **Teks Baris 2**:
> *"I just can't stop thinking about how amazing you are. You're honestly so attractive, but........ it's "*



---

## 💻 4. Referensi Implementasi CSS (Code Snippet)

```css
/* Card Container */
.card-container {
  width: 100%;
  max-width: 420px;
  background-color: #ffffff;
  border-radius: 16px;
  padding: 32px 24px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Form Input Name */
.name-input {
  width: 100%;
  padding: 10px 20px;
  border-radius: 25px;
  border: 1.5px solid #d0c0c0;
  text-align: center;
  font-size: 1rem;
  outline: none;
  margin-bottom: 12px;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background-color: #e63556;
  color: #ffffff;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease-in-out;
}

.submit-btn:hover {
  background-color: #c92242;
}

/* Confession Paragraph */
.confession-text {
  text-align: left;
  margin-top: 20px;
  color: #333333;
  font-size: 0.95rem;
  line-height: 1.6;
}

```