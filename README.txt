FX SAFAROV PRO V14 — O‘quv va bozor ma’lumotlari ilovasi

GitHub Pages: index.html, style.css, script.js fayllarini almashtiring.
Mavjud logo.png va config.js ni saqlang. README.txt majburiy emas.
V14 brauzer xotirasidagi V13 qaydlarini saqlaydi (bir xil domen bo‘lsa).

Qo‘shilgan: 2/4 grafik, timeframe tanlash, TradingView chizish/snapshot sozlamalari,
sevimlilar, qidiruv, aksiyalar heatmap, CSV tarixiy statistika va korrelyatsiya,
sham darslari, kalendar filtrlari, yangiliklar filtrlari, qo‘lda kiritiladigan
eslatmalar, offline izohlar, 6 dars va 10 savol, mahalliy profil, yutuqlar,
norasmiy PNG sertifikat, JSON zaxira eksporti, xavfsizlik, bosh menyuni sozlash,
UZ/EN/RU (qisman), ochilish animatsiyasi, ko‘rinish va animatsiyani kamaytirish.

Cheklovlar:
- TradingView vidjetlari internetga va manba ruxsatlariga bog‘liq. Grafiklar
  narxi kechikishi mumkin. Snapshot va sham countdown mavjud bo‘lsa ishlaydi.
- 2/4 grafik telefonning tik holatida vertikal, keng ekranda ikki ustunda.
- CSV: date,A,B kabi sarlavha, 3–10000 satr, ISO sana o‘sish tartibida, musbat
  raqamlar; korrelyatsiya ketma-ket qiymatlarning foiz o‘zgarishlari bo‘yicha.
- Eslatmalar ilova ochiq bo‘lganda yoki qayta ochilganda ishlaydi; fon push yo‘q.
- AI haqiqiy model emas. Matnli lug‘at va CSV bo‘yicha deterministik izohlar.
- Bulutli xotira, umumiy admin statistikasi, Telegram autentifikatsiyasi yo‘q.
  JSON eksport va qurilmadagi statistika bor. Server va autentifikatsiya kerak.
- Video darslar eski config.js dagi YouTube URL orqali ochiladi; yangi video
  kutubxonasi yo‘q. Rus tarjimasi asosiy navigatsiya va yangi matnlarda qisman,
  ayrim eski matnlar/vidjetlar inglizcha yoki o‘zbekcha.
- Sertifikat faqat mahalliy o‘quv natijasi, akkreditatsiyadan o‘tmagan.
- LocalStorage maxfiy ma’lumot uchun xavfsiz emas. Hech qanday broker ulanishi,
  savdo bitimlari yoki signallar yo‘q.
- JavaScript sintaksisi va CSV/Pearson hisoblashlari tekshirildi. Brauzer sinovi
  muhit cheklovi sabab bajarilmadi. Telegramda va vidjetlar bilan sinov kerak.
