# SkyMart

A modern e-commerce web application built with React, Redux Toolkit, and Tailwind CSS. SkyMart provides a responsive shopping experience with product discovery, category filtering, sorting, cart management, and user authentication.

## Overview

SkyMart is a frontend e-commerce project designed to demonstrate modern React development practices, state management, API integration, and responsive UI development.

It uses [FakeStoreAPI](https://fakestoreapi.com/) to retrieve product data and provides an interactive shopping experience through a clean interface.

## Features

### Authentication

- User registration and login.
- Password hashing using the Web Crypto API (PBKDF2).
- Session persistence using localStorage.
- Protected store routes.
- Guest-only authentication routes.
- Logout functionality.

### Product Discovery

- Dynamic product listing from FakeStoreAPI.
- Individual product detail pages.
- Category-based product filtering.
- Search products by title and category.
- Sort products by price and rating.
- Top Rated and New Arrivals sections.
- Related products.

### Shopping Cart

- Add products to the cart.
- Update product quantities.
- Remove individual products.
- Calculate cart totals.
- Persist cart data using localStorage.

### User Experience

- Responsive interface.
- Light and dark theme.
- Persistent theme preference.
- Loading skeletons.
- Error and empty states.
- Toast notifications.

## Tech Stack

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React 19         | UI development                    |
| Vite             | Development server and build tool |
| Tailwind CSS 4   | Styling                           |
| React Router DOM | Client-side routing               |
| Redux Toolkit    | Global state management           |
| React Redux      | React-Redux integration           |
| TanStack Query   | Server-state management           |
| Axios            | HTTP requests                     |
| React Hook Form  | Form handling and validation      |
| Lucide React     | Icons                             |
| React Hot Toast  | Notifications                     |
| Lenis            | Smooth scrolling                  |

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── context/
├── hooks/
├── layout/
├── pages/
├── routes/
├── services/
├── store/
│   └── slices/
├── theme/
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/mohdakdas-official/Skymart.git
```

2. Navigate to the project directory:

```bash
cd Skymart
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

## API

SkyMart uses [FakeStoreAPI](https://fakestoreapi.com/) for product data.

The application retrieves:

- All products.
- Individual product details.
- Product categories.
- Products by category.

**Note:** FakeStoreAPI is a demo API. Product prices are provided in USD, and its data does not represent a real inventory or purchasing system.

## Authentication Disclaimer

Authentication is implemented on the frontend for demonstration and learning purposes.

- User records and sessions are stored in browser localStorage.
- Passwords are hashed using PBKDF2 through the Web Crypto API.
- There is no backend authentication server or server-side authorization.

This implementation is not intended for production use.

## Author

**Mohd Akdas Ansari**

- GitHub: [@mohdakdas-official](https://github.com/mohdakdas-official)
- Linkedin: [@mohd-akdas](https://www.linkedin.com/in/mohd-akdas/)
- Project Repository: [SkyMart](https://github.com/mohdakdas-official/Skymart)

---

Built as a learning project to explore modern frontend development, application architecture, and state management.
