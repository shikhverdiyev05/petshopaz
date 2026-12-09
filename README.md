# petshop.az

petshop.az marketi üçün sayt və REST API. Frontend hazırdır (mock data ilə). Backend sonra yazılacaq.

## Stack

- `apps/web` — Next.js 15 (App Router) + TypeScript, Tailwind CSS 4, Redux Toolkit, Radix UI, Inter font
- `apps/api` — Node.js + Express 5 + TypeScript, REST API (`/api/v1`)
- `packages/shared` — ümumi tiplər və zod sxemləri
- `supabase` — Postgres sxemi və demo data (SQL miqrasiyaları)

## Frontend səhifələri

| Yol | Səhifə |
| --- | --- |
| `/` | Ana səhifə: hero, kategoriyalar, çox satılanlar, endirim banneri, yeni məhsullar, üstünlüklər, rəylər |
| `/category/[slug]` | Kateqoriya: filter sidebar, sıralama, məhsul grid-i, səhifələmə |
| `/product/[slug]` | Məhsul detalı: qalereya, ölçü seçimi, səbətə at, tablar, oxşar məhsullar |
| `/cart` | Səbət və sifariş: məhsullar, promo kod, çatdırılma və ödəniş forması |
| `/login` | Daxil ol və qeydiyyat (tablar, validasiya) |
| `/contact` | Əlaqə və haqqımızda, xəritə paneli, mesaj forması |
| `/search?q=` | Axtarış nəticələri |
| `/favorites` | Seçilmişlər (boş vəziyyət) |

## Dizayn

- Rənglər `apps/web/src/app/globals.css` faylındadır: `--brand #2F80ED`, `--navy #1E3A8A`, `--pale #EAF3FF`, `--gold #FFB703`, `--ink #1F2937`, `--line #E0E6F2`, `--deep #11254A`.
- `@theme` bloku rəngləri Tailwind siniflərinə çevirir: `bg-brand`, `text-navy`, `bg-gold` və s.
- Font: Inter, lokal fayl `apps/web/public/fonts/inter-latin.woff2` (`next/font/local`).
- Şəkillər: `apps/web/public/images` (logo, hero, məhsul fotoları).

## Qovluq quruluşu

```
apps/
  web/
    public/fonts, public/images
    src/app/                 # səhifələr
    src/components/          # layout, home, category, product, cart, ui
    src/lib/api/             # RTK Query slice
    src/lib/features/cart/   # Redux səbət slice + selectorlar
    src/lib/data.ts          # mock kataloq (backend hazır olana qədər)
  api/
    src/app.ts               # Express app
    src/routes/              # /api/v1 route-ları
    src/services/            # Supabase sorğuları
packages/shared/src/         # types.ts, schemas.ts
supabase/migrations/         # 0001_init.sql, 0002_seed.sql
```

## Quraşdırma

```bash
npm install
```

`packages/shared` paketi `prepare` skripti ilə avtomatik build olunur.

### Environment

Fayllar hazırdır, boş dəyərləri doldurun:

- `apps/web/.env.local` — `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CONTACT_*`, `NEXT_PUBLIC_WHATSAPP`
- `apps/api/.env` — `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, `CORS_ORIGINS`

### Supabase

SQL Editor-də sıra ilə işə sal:

1. `supabase/migrations/0001_init.sql`
2. `supabase/migrations/0002_seed.sql`

### İşə salma

```bash
npm run dev:web   # http://localhost:3000
npm run dev:api   # http://127.0.0.1:4000
```

## REST API

| Metod | Yol | Təsvir |
| --- | --- | --- |
| GET | `/api/v1/health` | Sağlamlıq yoxlaması |
| GET | `/api/v1/categories` | Kateqoriyalar |
| GET | `/api/v1/products` | Məhsullar (`page`, `limit`, `search`, `category`) |
| GET | `/api/v1/products/:slug` | Məhsul detalları |
| POST | `/api/v1/orders` | Sifariş yaratmaq |

## Vercel

İki ayrı Vercel layihəsi, eyni repo-dan:

1. **Web**: Root Directory = `apps/web`. Env: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. **API**: Root Directory = `apps/api`. Env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGINS` (web domeni).

## Qeydlər

- Səbət demo üçün dizayndakı 2 məhsulla başlayır (`cart-slice.ts`). Backend qoşulanda bu dəyişəcək.
- Login, qeydiyyat, sifariş və əlaqə formaları yalnız frontend validasiyası ilə işləyir; məlumat göndərmir.
- Axtarış və kateqoriya səhifələri `src/lib/data.ts` mock datasından oxuyur.
