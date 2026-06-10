# SmartShop Portal

An Angular application that demonstrates routing, inter-component communication, API integration, RxJS, and route protection via Auth Guard.

## Tech Stack

- **Angular** 21
- **TypeScript** 5.9
- **RxJS** 7.8
- **Tailwind CSS** 4
- **DummyJSON API** (authentication & products)

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- [Angular CLI](https://angular.dev/tools/cli) v21

Install Angular CLI globally if you haven't already:

```bash
npm install -g @angular/cli
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Sri-Manikandan/Angular-Smart-Shop.git
cd Angular-Smart-Shop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
ng serve
```

Open your browser and navigate to:

```
http://localhost:4200
```

The app reloads automatically whenever you edit source files.

## Login Credentials

The app authenticates against the [DummyJSON API](https://dummyjson.com/docs/auth). Use any valid DummyJSON user, for example:

| Field    | Value       |
| -------- | ----------- |
| Username | `emilys`    |
| Password | `emilyspass`|

## Application Routes

| Route             | Access     | Description                   |
| ----------------- | ---------- | ----------------------------- |
| `/login`          | Public     | Login page                    |
| `/dashboard`      | Protected  | User dashboard with nav links |
| `/products`       | Protected  | Product listing               |
| `/products/:id`   | Protected  | Product details               |
| `/profile`        | Protected  | Logged-in user profile        |

Protected routes redirect to `/login` if the user is not authenticated.

## Features

- **Login** — authenticates via `POST https://dummyjson.com/auth/login`
- **Dashboard** — shows a personalized welcome message using `BehaviorSubject`
- **Products** — fetches and lists products from `GET https://dummyjson.com/products`
- **Product Details** — reads product ID from route params, fetches full details
- **Header** — displays `Hello, <firstname>` and a Logout button after login
- **Auth Guard** — protects all routes except `/login`
- **RxJS** — `BehaviorSubject` for shared user state, `tap`/`catchError` in API calls

## Project Structure

```
src/app/
├── components/
│   ├── login/
│   ├── dashboard/
│   ├── products/
│   ├── product-details/
│   ├── profile/
│   └── header/
├── guards/
│   └── auth.guard.ts
├── models/
│   └── login.model.ts
├── services/
│   ├── auth.service.ts
│   └── product.service.ts
├── app.routes.ts
├── app.config.ts
└── app.ts
```

## Build for Production

```bash
ng build
```

Output is placed in the `dist/` directory.

## Running Unit Tests

```bash
ng test
```
