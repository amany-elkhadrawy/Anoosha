# Anoosha

Anoosha is a full-stack e-commerce application: a clothing-and-lifestyle storefront with a customer account area and an admin dashboard. It is built as the final project of a MEAN-stack training programme, with an Angular 22 frontend in `client/` and an Express 5 + MongoDB API in `server/`.

## Overview

Customers can browse products by category, search and sort them, open a product with its image gallery, save items to a wishlist, add them to a cart, and place an order with a shipping address. Accounts are created with an email verification code, and passwords can be reset by email. Every order a customer places is listed with its current status.

Administrators get a dashboard with headline numbers and two charts, a product manager with image upload, an order manager that moves orders through their statuses, and a user list.

## Tech stack

**Client**

- Angular 22 with standalone components, signals and `httpResource` for data loading
- Signal-based forms for validation
- TypeScript
- Bootstrap 5, Bootstrap Icons and ng-bootstrap (pagination, modals)
- ngx-sonner for toast notifications

**Server**

- Node.js and Express 5
- MongoDB with Mongoose (schemas, hooks, aggregation)
- JSON Web Tokens for authentication, bcryptjs for password hashing
- Yup schemas for request validation
- Multer with Cloudinary storage for image uploads
- Nodemailer (Gmail) for verification and password-reset emails
- Helmet, morgan and express-rate-limit middleware

## Features

### Storefront

- Home page with a featured product, floating product cards, "New this week", "Best sellers" ranked from real order items, category cards with live product counts, and a newsletter form validated in the browser
- Shop page with category filter (clothes, sports, accessories, home, beauty), debounced search, sorting and pagination
- Product details page with an image gallery, quantity selector, add-to-cart and wishlist toggle
- About page and a styled 404 page
- Light and dark theme toggle, remembered in `localStorage`
- Scroll-reveal directive for section animations
- Toast notifications for actions and errors

### Cart and wishlist

- Cart kept in `localStorage`: add, change quantity, remove, clear, with live item count and total
- Wishlist kept in `localStorage`, with a counter in the navbar
- Both counters animate when they change

### Checkout and orders

- Checkout form for the shipping address (name, phone, city, street, postal code) with signal-forms validation
- The order total is calculated on the server from the item prices, so the client cannot send its own total
- On success the cart is cleared and the customer is sent to their order history
- Order history list with status badges, plus an order details page
- Order statuses: pending, confirmed, shipped, delivered, cancelled

### Accounts and authentication

- Sign up with name, email and password; the password is hashed with bcrypt before it is stored
- A 6-digit code is emailed to confirm the account; the code expires after 10 minutes and can be resent
- Login returns a JWT valid for 7 days, stored in `localStorage`; an HTTP interceptor adds the `Authorization: Bearer` header to API calls
- Forgot password sends a reset link by email; the token is stored hashed (SHA-256) and expires after 10 minutes
- Route guards: login required, logged-in-only pages, auth pages that redirect signed-in users, and a role guard for the admin area
- Profile page with the account's details and order history; the address, payment and notification tabs are interface placeholders

### Admin dashboard

- Dashboard with stat cards (products, users, orders, revenue) and two charts: orders by status (bar) and revenue for the last seven days (line)
- Manage products: list of products, add, edit and delete through modal dialogs, a main image plus up to five gallery images uploaded to Cloudinary, removal of existing gallery images, soft delete and permanent delete (which also deletes the images from Cloudinary)
- Manage orders: every order with its customer, inline status change and a details modal
- Manage users: list of users with their role and confirmation state

### API

- REST endpoints under `/auth`, `/products`, `/orders`, `/users` and `/stats`
- List endpoints support filtering (`?price[gte]=100`), sorting, field selection, keyword search and pagination
- Category aggregation endpoint returning product counts and price ranges per category
- Central error handler that turns Mongoose, duplicate-key and JWT errors into JSON responses
- Helmet, a 100-requests-per-15-minutes rate limit, a 10 kB JSON body limit and CORS
- Soft-delete hooks keep deleted products and users out of normal queries

## Project structure

```
anousha/
├── client/                      Angular application
│   ├── public/assets/           images used by the pages
│   └── src/app/
│       ├── components/          navbar, footer, cards, product modals, charts, pagination
│       ├── directives/          scroll-reveal directive
│       ├── guard/               auth, logged, home and role route guards
│       ├── interceptor/         adds the JWT to outgoing requests
│       ├── layouts/             main, auth and admin shells
│       ├── models/              TypeScript interfaces for the API data
│       ├── pages/               home, shop, product, cart, checkout, orders, auth, admin
│       └── services/            auth, product, cart, wishlist, order, stats and theme services
└── server/                      Express API
    ├── config/                  MongoDB connection and Cloudinary storage
    ├── features/                auth, products, orders, users, stats
    │   └── <feature>/           routes, controller, service and model
    ├── middlewares/             authentication, role check, validation, image handling, errors
    ├── utils/                   query builder, error class, email template, image cleanup
    ├── validations/             Yup request schemas
    ├── public/                  static error page
    ├── app.js                   Express app and route mounting
    └── server.js                database connection and HTTP server
```

## Running it locally

You need Node.js 20 or newer, npm, a MongoDB database (local or Atlas), a Cloudinary account and a Gmail account with an app password.

### 1. API

```bash
cd server
npm install
cp .env.example .env
# fill in the values in .env
npm run dev
```

The API listens on `http://localhost:3000` unless `PORT` says otherwise.

### 2. Client

```bash
cd client
npm install
npm start
```

The app runs on `http://localhost:4200`. The API address it calls is set in `client/src/environments/environment.development.ts` (`apiLink`).

### Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Port the API listens on |
| `ENVIRONMENT` | `development` returns stack traces in error responses |
| `DATABASE_URL` | MongoDB connection string |
| `CLOUD_NAME` | Cloudinary cloud name |
| `API_KEY` | Cloudinary API key |
| `API_SECRET` | Cloudinary API secret |
| `SALT_ROUNDS` | bcrypt cost factor |
| `USER_EMAIL` | Gmail address used to send emails |
| `USER_PASS` | Gmail app password |
| `SECRET_KEY` | Secret used to sign JWTs |
| `FRONTEND_LINK` | Client URL used in password-reset links |

### Admin account

Register normally and confirm the email, then give that user the admin role in MongoDB:

```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

Log in again afterwards: the role is read from the token, so an older token still has the user role.

## Notes

- This project was built during a MEAN-stack training programme, following the instructor's sessions and then extended with the cart, checkout, orders, wishlist, profile and admin areas.
- The address book, payment methods and notification switches in the profile are interface placeholders. No payment provider is connected and no card data is stored.

## Author

Amany Elkhadrawy
