Đề 1
Nguyễn Thị Hoài Hà - 22IT073 -22GIT2
---

# 📱 Ứng Dụng Ghi Chú Di Động (React + Capacitor + Preferences)

Ứng dụng di động đơn giản giúp người dùng **tạo, xem và quản lý ghi chú**, được phát triển bằng **React + Capacitor + TypeScript**, lưu dữ liệu cục bộ bằng **Capacitor Preferences Plugin**.
Giao diện thân thiện, dễ dùng, hoạt động tốt trên web, Android, và iOS.

---

## 🚀 Tính năng

* 📝 **Xem danh sách ghi chú**
* ➕ **Thêm ghi chú mới**
* ✅ **Đánh dấu hoàn thành** (gạch ngang nội dung)
* ❌ **Xoá ghi chú**
* 💾 **Lưu dữ liệu cục bộ** bằng `@capacitor/preferences` (vẫn còn khi mở lại app)
* 🌐 **Giao diện đơn giản, thân thiện**

---

## 🧩 Cấu trúc màn hình

| Màn hình                      | Chức năng                                                            |
| ----------------------------- | -------------------------------------------------------------------- |
| **Màn hình chính (NoteList)** | Hiển thị danh sách ghi chú, có nút **＋** để thêm mới                 |
| **Màn hình thêm (AddNote)**   | Nhập nội dung ghi chú, bấm **Lưu** để lưu và quay lại màn hình chính |

---

## 🛠️ Công nghệ sử dụng

* ⚛️ **React 18** + **Vite**
* 🧱 **TypeScript**
* ⚡ **Capacitor 6**
* 💾 **@capacitor/preferences** — plugin lưu dữ liệu cục bộ
* 🎨 **CSS thuần (Tailwind-like layout)**

---

## 📂 Cấu trúc thư mục

```
src/
 ├─ App.tsx
 ├─ main.tsx
 ├─ types.ts
 ├─ index.css
 └─ pages/
     ├─ NoteList.tsx
     └─ AddNote.tsx
```

---

## ⚙️ Cài đặt & chạy thử
```
cd my-notes-app
npm install
```

### 2️⃣ Cài Capacitor và Preferences plugin

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/preferences
```

### 3️⃣ Khởi tạo Capacitor (nếu chưa có)

```bash
npx cap init my-notes-app com.example.mynotes
```

---

## 💻 Chạy trên Web (Development)

```bash
npm run dev
```

Truy cập: **[http://localhost:5173](http://localhost:5173)**

---

## 📱 Build cho Android

```bash
# Build web assets
npm run build

# Copy assets vào Capacitor native project
npx cap copy

# Thêm nền tảng Android nếu chưa có
npx cap add android

# Mở Android Studio
npx cap open android
```

Sau đó **Run app** trên thiết bị thật hoặc emulator.

---

## 🧠 Giải thích kỹ thuật

* `Preferences.get({ key })` → lấy dữ liệu theo key
* `Preferences.set({ key, value })` → lưu dữ liệu
* Dữ liệu được lưu dưới dạng chuỗi JSON (`stringify / parse`)
* Mỗi ghi chú có cấu trúc:

  ```ts
  interface Note {
    id: string;
    text: string;
    createdAt: string;
    done: boolean;
  }
  ```

---



## 🧰 Một số lệnh hữu ích

| Lệnh                   | Mô tả                |
| ---------------------- | -------------------- |
| `npm run dev`          | Chạy bản web dev     |
| `npm run build`        | Build web assets     |
| `npx cap sync`         | Đồng bộ web → native |
| `npx cap open android` | Mở Android Studio    |


