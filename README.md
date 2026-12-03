# Waktu Solat (React + Vite)

Data: JAKIM e-Solat, melalui proxy Spring MVC (`SolatProxyController.java`) kerana JAKIM menyekat CORS.

## Pembangunan
```bash
npm install
npm run dev              # http://localhost:5173  (Vite mengendalikan /api/solat sendiri)
```

## Pengeluaran (deploy bersama Spring MVC)
```bash
npm run build
```
Salin kandungan folder `dist/` ke `src/main/webapp/waktu-solat/` (atau mana-mana folder statik).
Buka `http://<server>/<context>/waktu-solat/index.html`. `base: "./"` dan `api/solat` relatif
membolehkannya berfungsi di bawah sebarang context path.

Pastikan Spring MVC anda tidak memintas fail statik (`<mvc:resources>` atau `<mvc:default-servlet-handler/>`).

## Struktur
- `src/lib` – masa MYT, API JAKIM, zon & pengesanan lokasi, notifikasi
- `src/hooks` – `useNow`, `usePrayerData`, `useReminders`, `useLocalStorage`
- `src/components` – kad waktu seterusnya, senarai, pemilih zon, tetapan, toast

## Deploy ke Cloudflare Pages
Folder `functions/` menggantikan `SolatProxyController.java` (tidak perlu server Java).
```bash
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name waktu-solat
```
Atau sambungkan repo Git dalam dashboard Cloudflare Pages:
build command `npm run build`, output directory `dist`.

Ujian function Cloudflare secara setempat (pilihan): `npm run build && npx wrangler pages dev dist`

## Guna Docker (tanpa pasang Node di mesin)
```bash
docker compose up
```
Buka http://localhost:5173 . Deploy dari Docker:
```bash
docker compose run --rm -e CLOUDFLARE_API_TOKEN=xxx -e CLOUDFLARE_ACCOUNT_ID=yyy app \
  sh -c "npm install && npm run build && npx --yes wrangler pages deploy dist --project-name waktu-solat --branch main"
```

## Server Node.js sendiri (tanpa Cloudflare / Spring)
`server.js` menghidangkan React dan /api/solat (terus ke JAKIM) dalam satu proses.
```bash
npm run build && npm start                      # http://localhost:3000
docker compose -f docker-compose.prod.yml up --build -d
```
