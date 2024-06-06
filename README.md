# Instagram Viewer

## Overview

Instagram Viewer is a web application that allows users to view Instagram stories, profiles, and other public content without needing an Instagram account. The front end is built with React, TypeScript, and Tailwind CSS, while the backend is powered by Python, SQL, and Docker.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Features

- View Instagram stories without logging in.
- Browse Instagram profiles and their posts.
- Responsive design with Tailwind CSS.
- Scalable backend with Python and SQL.
- Containerized deployment with Docker.

## Technologies Used

### App

- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A superset of JavaScript that adds static types.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.

### Server

- **Python**: A programming language that lets you work quickly and integrate systems more effectively.
- **SQL**: Structured Query Language, used for managing and manipulating relational databases.
- **Flask**: A micro web framework written in Python.
- **SQLAlchemy**: An SQL toolkit and Object-Relational Mapping (ORM) library for Python.
- **Docker**: A set of platform-as-a-service products that use OS-level virtualization to deliver software in packages called containers.

## Installation

### Prerequisites

- Node.js and npm (for the frontend)
- Python 3.9+
- Docker

### Backend Setup

1. Clone the repository:

    ```sh
    git clone https://github.com/saram-aman/Instagram-Viewer.git
    cd Instagram-Viewer
    ```

2. Set up the virtual environment and install dependencies:

    ```sh
    python -m venv venv
    source venv/bin/activate  # On Windows use `venv\Scripts\activate`
    pip install -r requirements.txt
    ```

3. Create a `.env` file in the project root and add your environment variables:

    ```
    POSTGRES_URL=postgresql://user:password@localhost/mydatabase
    ```

4. Build and run the Docker containers:

    ```sh
    docker-compose up --build
    ```

### App Setup

1. Navigate to the frontend directory and install dependencies:

    ```sh
    cd App
    npm install
    ```

2. Start the development server:

    ```sh
    npm start
    ```

## Usage

- Visit `http://localhost:3000` to access the App.
- The Server API will be running on `http://localhost:5000`.

## Project Structure

```
instagram-viewer/
├── Server/
│   ├── __init__.py
│   ├── config.py
│   ├── main.py
│   ├── models.py
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── user_routes.py
│   │   └── item_routes.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── user_service.py
│   │   └── item_service.py
│   ├── utils/
│       ├── __init__.py
│       ├── db.py
│       └── validators.py
├── tests/
│   ├── __init__.py
│   ├── test_main.py
│   ├── test_models.py
│   ├── test_user_routes.py
│   └── test_item_routes.py
├── App/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── index.tsx
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
├── .env
├── .gitignore
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## API Endpoints

### User Routes

- `GET /users/`: Get a list of users.
- `POST /users/`: Create a new user.

### Item Routes

- `GET /items/`: Get a list of items.
- `POST /items/`: Create a new item.

## Contributing

1. Fork the repository.
2. Create a new branch: `git checkout -b feature-name`.
3. Make your changes and commit them: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.