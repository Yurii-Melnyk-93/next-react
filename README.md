# DocPay Invoicing — pet-проєкт для позицій Junior Fullstack (Next.js/TS/PostgreSQL, fintech)

Міні-SaaS для виставлення інвойсів фрилансерами/ФОП клієнтам, з емуляцією платіжного провайдера.
Мета — закрити практикою кожен пункт "must have" типової fintech-вакансії (Next.js App Router,
TypeScript strict, Prisma+PostgreSQL, Zod, Inngest, Redis, Docker Compose, Git-флоу).

## Чому саме це

- Multi-tenancy (кожен користувач = "організація", дані ізольовані по `organizationId") —
  демонструє розуміння архітектури, яку явно згадано у вакансії.
- Інвойси/платежі — природний привід для background jobs (нагадування про несплачений інвойс,
  генерація PDF, обробка вебхука "оплати") і для чіткої бізнес-логіки з edge-cases.
- Достатньо маленький, щоб зробити за 3-4 тижні в вільний час, але достатньо "справжній", щоб
  було що показати на співбесіді.

## Стек

| Шар            | Технологія                                   |
|----------------|-----------------------------------------------|
| Frontend       | Next.js 14 (App Router), React, MUI          |
| Backend        | Next.js Route Handlers + Server Actions       |
| ORM / DB       | Prisma + PostgreSQL                           |
| Валідація      | Zod (shared схеми клієнт/сервер)              |
| Async / jobs   | Inngest (нагадування, обробка вебхуків, PDF)  |
| Кеш            | Redis (кеш списку інвойсів, rate-limit)       |
| Тести          | Vitest + Testing Library                      |
| Інфра          | Docker Compose (postgres, redis)              |

## Доменна модель (перша ітерація)

```
Organization (tenant)
  └── User (owner/member, роль)
  └── Client (контрагент, якому виставляють інвойс)
  └── Invoice
        ├── status: DRAFT | SENT | PAID | OVERDUE | CANCELLED
        ├── items: InvoiceItem[] (назва, qty, price)
        └── payments: Payment[] (емуляція платіжного вебхука)
```

Один-до-багатьох: Organization→User, Organization→Client, Organization→Invoice, Invoice→InvoiceItem.
Багато-до-багатьох свідомо не форсуємо в MVP (не соромно винести пізніше, напр. Invoice↔Tag).

## Roadmap (по тижнях, orientировочно)

### Тиждень 1 — фундамент
- [ ] `docker-compose up` піднімає postgres + redis
- [ ] Prisma schema: Organization, User, Client, Invoice, InvoiceItem, Payment
- [ ] Auth (мінімально: email+password, сесія через cookie; можна NextAuth/Auth.js)
- [ ] Ізоляція даних по `organizationId` у кожному запиті (middleware/helper `getCurrentOrg()`)

### Тиждень 2 — інвойси
- [ ] CRUD клієнтів (Client) — Server Actions + Zod-валідація на сервері й клієнті
- [ ] CRUD інвойсів: створення драфта, додавання позицій, підрахунок суми
- [ ] Список інвойсів — Server Component, фільтр по статусу, кешування списку в Redis
- [ ] UI на MUI: таблиця інвойсів, форма створення, статус-бейджі

### Тиждень 3 — платежі та фонові задачі
- [ ] Route Handler `/api/webhooks/payments` — емуляція вхідного вебхука від "платіжного провайдера"
  (перевірка підпису, ідемпотентність по `eventId`)
- [ ] Inngest job: після SENT інвойса → через N днів, якщо не PAID, позначити OVERDUE і
  запланувати нагадування (лог/email-заглушка)
- [ ] Inngest job: генерація PDF інвойса в фоні (можна заглушкою: просто HTML→текстовий "PDF")
- [ ] Ручка "Simulate payment" у UI, яка стукає в webhook-ендпоінт (симулює провайдера)

### Тиждень 4 — якість і полірування
- [ ] Unit-тести (Vitest): бізнес-логіка підрахунку суми інвойса, переходи статусів, Zod-схеми
- [ ] Обробка помилок і edge cases (прострочені інвойси, дублікати вебхуків, права доступу)
- [ ] README з поясненням архітектурних рішень (multi-tenancy, чому Inngest, чому Redis)
- [ ] (опційно) Turborepo: винести `packages/db` (Prisma-клієнт) та `packages/ui` окремими пакетами,
  щоб показати розуміння Monorepo — саме це "nice to have" у вакансії

## Що показати на співбесіді

1. Чому дані ізолюються по `organizationId`, а не по окремих БД/схемах — trade-off простота vs
   ізоляція.
2. Чому обробка вебхука має бути ідемпотентною і як це протестовано.
3. Чому фонові задачі (Inngest), а не просто `setTimeout`/cron у процесі Next.js.
4. Приклад Zod-схеми, що використовується і на клієнті (форма), і на сервері (Server Action) —
   одне джерело правди для валідації.

## Запуск (після scaffold-у залежностей)

```bash
docker-compose up -d
npm install
npx prisma migrate dev
npm run dev
```

Background jobs (Inngest) are optional for the core app to work — invoice creation and payments
work without them. To actually run the `markOverdueInvoice` job locally, also start the Inngest
Dev Server in a separate terminal and point it at the app's `/api/inngest` route:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```
