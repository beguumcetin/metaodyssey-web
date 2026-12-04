# MetaOdyssey

Erasmus+ KA152-YOU gençlik değişimi **MetaOdyssey**'in tanıtım sitesi (13–20 Aralık 2026, Manisa).
Tek sayfa, TR/EN dil geçişli; gece müzesi teması (lacivert + altın) ve bol hareket.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statik çıktı: out/
```

`next.config.ts` içinde `output: "export"` açık: `npm run build` sonrası `out/` klasörü
herhangi bir statik sunucuya (dernek sitesi, GitHub Pages, Netlify, Vercel) olduğu gibi yüklenebilir.
Site alan adının kökünde değil de bir alt yolda (ör. `/metaodyssey`) yayınlanacaksa
`basePath` ayarı ve CSS'teki `/assets/...` yolları güncellenmeli.

## Yapı

| Yol | İçerik |
| --- | --- |
| `app/page.tsx` | Bölümlerin sırası |
| `app/globals.css` | Tüm stil (orijinal tasarımdan birebir) |
| `components/Hero.tsx` | Üst bar, giriş, kayan şehir adları |
| `components/Countdown.tsx` | Geri sayım + sayaçlar |
| `components/Project.tsx` | Proje, hedefler, 3 aşama, yana kayan rota |
| `components/Sections.tsx` | Program, sanal müze, ortaklar, günlük, Instagram, katılımcılar, alt bilgi |
| `components/Motion.tsx` | Açılış animasyonu ve tüm dekoratif hareket (azaltılmış harekette kapalı) |
| `lib/programme.ts` | Gün gün program ve tarihler: **program değişirse burayı düzenleyin** |
| `public/assets`, `public/docs` | Görseller, logolar, program PDF'i |

Metinler her yerde `<Bi tr="…" en="…" />` ile iki dilli yazılır; dil `<html data-lang>` ile CSS üzerinden değişir.

## Görsel kaynakları

Mekân fotoğrafları Wikimedia Commons'tan, renkleri düzenlendi. Sitede bir "Künye" bölümüne konmalı:
Celsus — Benh LIEU SONG (CC BY-SA 3.0); Efes panorama — Katanom (CC BY-SA 4.0);
Aigai — Following Hadrian (CC BY-SA 2.0); Sardes — simonjenkins (CC BY-SA 2.0);
Ionic capital — Mark Landon (CC BY 4.0); Colosseum — Diliff (CC BY-SA 2.5).

---

Avrupa Birliği tarafından finanse edilmiştir. Proje no 2025-3-TR01-KA152-YOU-000382053.
