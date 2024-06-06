# Instagram Viewer Server

## Overview

This is the backend for the Instagram Viewer application, which allows users to view Instagram stories, profiles, and other public content without needing an Instagram account. It is built using Python, SQL, Flask, and Docker.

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

- Provide API endpoints to access Instagram data.
- Use SQL for data management.
- Containerized deployment with Docker.

## Technologies Used

- **Python**: A programming language that lets you work quickly and integrate systems more effectively.
- **SQL**: Structured Query Language, used for managing and manipulating relational databases.
- **Flask**: A micro web framework written in Python.
- **SQLAlchemy**: An SQL toolkit and Object-Relational Mapping (ORM) library for Python.
- **Docker**: A set of platform-as-a-service products that use OS-level virtualization to deliver software in packages called containers.

## Installation

### Prerequisites

- Python 3.9+
- Docker

### Setup

1. Clone the repository:

    ```sh
    git clone https://github.com/saram-aman/Instagram-Viewer.git
    cd Instagram-Viewer/Server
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

## Usage

- The backend API will be running on `http://localhost:5000`.

## Project Structure

```
App/
├── app/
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