CREATE TABLE
    users (
        id BIGSERIAL PRIMARY KEY,
        username VARCHAR(30) NOT NULL,
        email VARCHAR(30) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'user',
        is_admin BOOLEAN DEFAULT FALSE,
        is_verified BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ (0) DEFAULT NOW ()
    );

CREATE TABLE
    categories (
        id BIGSERIAL PRIMARY KEY,
        name VARCHAR(60) NOT NULL UNIQUE,
        created_at TIMESTAMPTZ (0) DEFAULT NOW ()
    );

CREATE TABLE
    books (
        id BIGSERIAL PRIMARY KEY,
        title VARCHAR(120) NOT NULL,
        author VARCHAR(80) NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        category_id BIGINT REFERENCES categories (id) ON DELETE SET NULL,
        created_at TIMESTAMPTZ (0) DEFAULT NOW ()
    );