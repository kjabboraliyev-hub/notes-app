# Notes App

A simple Notes CRUD practice application built with Laravel 13, Inertia.js, React, TypeScript, PostgreSQL 16 (Docker), and Pest.

## Features

-   List notes (latest first) with search filter
-   Create, edit, and delete notes with validation and toast notifications
-   Feature tests with Pest covering create, update, and delete actions

## Setup & Run (For Reviewers)

1. **Install PHP & Node dependencies:**

    ```bash
    composer install
    npm install
    ```

2. **Start PostgreSQL 16 in Docker (port 5433):**

    ```bash
    docker run --name notes-pg -e POSTGRES_USER=notes -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=notes -p 5433:5432 -d postgres:16
    docker exec notes-pg psql -U notes -d notes -c "CREATE DATABASE notes_test;"
    ```

3. **Configure environment:**

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

    Update `.env` database settings:

    ```env
    DB_CONNECTION=pgsql
    DB_HOST=127.0.0.1
    DB_PORT=5433
    DB_DATABASE=notes
    DB_USERNAME=notes
    DB_PASSWORD=secret
    ```

4. **Run migrations & start dev server:**
    ```bash
    php artisan migrate
    composer run dev
    ```

## Running Tests

```bash
php artisan test
```
