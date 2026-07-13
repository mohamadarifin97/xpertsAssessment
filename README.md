# Mini-CRM Admin Panel

An admin panel built with Laravel to manage companies and their employees.

## Tech Stack

- **Backend:** Laravel 13, PHP 8.3+
- **Frontend:** Inertia.js + React, Tailwind CSS
- **Database:** SQLite
- **Auth:** Laravel Breeze (registration disabled)

## Features

- Admin authentication (login only)
- CRUD for Companies (name, email, logo min 100x100, website)
- CRUD for Employees (first name, last name, company, email, phone)
- Form Request validation
- Pagination (10 entries per page)
- Logo upload and storage in `storage/app/public`
- REST API endpoint for companies with employee count

## Setup

### Prerequisites

- PHP 8.3+
- Composer
- Node.js 18+

### Installation

```bash
composer install
cp .env.example .env
php artisan key:generate
npm install --legacy-peer-deps
npm run build
php artisan migrate --seed
php artisan storage:link
```

### Running

```bash
# Terminal 1
php artisan serve

# Terminal 2
npm run dev
```

Visit `http://localhost:8000` — you'll be redirected to the login page.

### Default Credentials

| Field    | Value          |
|----------|----------------|
| Email    | admin@admin.com |
| Password | password       |

### Seeded Data

- 1 admin user
- 2 companies, each with 20 employees

## API

### Get Company with Employees

```
GET /api/v1/companies/{id}
```

Response includes `employee_count` attribute:

```json
{
  "data": {
    "id": 1,
    "name": "Acme Corp",
    "email": "contact@acme.com",
    "logo": "http://localhost:8000/storage/logos/abc.png",
    "website": "https://acme.com",
    "employee_count": 20,
    "employees": [...],
    "created_at": "...",
    "updated_at": "..."
  }
}
```

## Testing with Postman

1. Import the API endpoint `GET http://localhost:8000/api/v1/companies/1`
2. Set `Accept: application/json` header
3. Send the request
