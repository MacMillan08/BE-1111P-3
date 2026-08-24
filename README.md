# E-Commerce Backend API

A production-shaped e-commerce REST API built with NestJS, Prisma and PostgreSQL. It covers the full path from a user signing up to an order being placed: authentication with refresh-token rotation, permission-based access control, a product catalogue with image uploads, a per-user cart, and checkout that preserves historical order accuracy.

## Stack

TypeScript · NestJS 10 · PostgreSQL · Prisma ORM 5 · Passport-JWT · bcrypt · class-validator · Swagger/OpenAPI

## Features

**Authentication.** Email/password signup and login. Passwords are hashed with bcrypt and never stored or returned in plain text. Login issues a short-lived access token and a refresh token; only a **hashed** version of the refresh token is persisted (`User.hashedRefreshToken`), so a database leak does not hand an attacker usable sessions. Refreshing rotates the token.

**Authorization.** Access control is permission-based rather than role-based. A user has many roles (`UsersRoles`), and a role has many permission keys (`RolesPermissions`). Endpoints declare the permission they need through a custom decorator, and a guard resolves it at request time. This means adding a new capability is a data change, not a code change — no `if (user.role === 'admin')` scattered through the codebase.

**Catalogue.** Products belong to categories, carry stock, and support multiple photos with one designated primary image. Slugs are generated with `slugify`.

**Cart and checkout.** Each user has at most one cart (`Cart.userId` is unique), and a product can appear only once per cart (`@@unique([cartId, productId])`) — quantity is a column, not a duplicated row. At checkout, each `OrderItem` stores the **unit price at the time of purchase**. Product prices can change afterwards without rewriting history, which is the behaviour you actually want when an order is a financial record.

**Data integrity.** Delete behaviour is declared explicitly per relation rather than left to defaults. Deleting a user cascades to their cart and role assignments, but `OrderItem → Product` uses `onDelete: Restrict`, so a product that appears in any order cannot be deleted out from under that order.

**Validation and docs.** Every request body goes through a DTO validated by `class-validator`. The API is documented with Swagger and browsable at `/api`.

## Data model

```
User ──< UsersRoles >── Role ──< RolesPermissions
 │
 ├── Cart ──< CartItem >── Product
 ├──< Order ──< OrderItem >── Product
 └──< Comment >── Product
                  Product >── Category
                  Product ──< ProductPhoto
```

12 tables. `Order.status` is a `PENDING | COMPLETED | CANCELED` enum. All entities carry `createdAt` / `updatedAt`.

## Getting started

**Requirements:** Node.js 18+, PostgreSQL 14+

```bash
npm install
cp .env.example .env        # fill in DATABASE_URL and JWT secrets
npx prisma migrate dev
npm run start:dev
```

The API runs on `http://localhost:3000`, Swagger docs on `http://localhost:3000/api`.

### Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Signing secret for access tokens |
| `JWT_REFRESH_SECRET` | Signing secret for refresh tokens (must differ from the above) |

## Project structure

```
src/
├── auth/            # login, signup, refresh; JWT strategy, guard, decorators
├── authorization/   # permission constants, guards, @RequirePermission decorator
├── users/
├── roles/
├── products/
├── product-photos/  # upload and primary-image handling
├── categories/
├── cart/
├── order/
└── comments/
```

## Notes

Two things I would change if I rebuilt this:

- `price` and `totalAmount` are typed `Float`. Floating point is the wrong representation for money — `0.1 + 0.2 !== 0.3` turns into cent-level drift once you start summing line items. `Decimal @db.Decimal(10, 2)` is the correct choice and is what I would use now.
- Checkout writes several rows that must all succeed or all fail. That work belongs inside a single Prisma transaction.
- Jest and Supertest are configured, but the only spec in `test/` is the default scaffold. The permission guards and the checkout flow are the two places that most need real coverage, and they have none.

Built as part of an 8-month backend development program.
