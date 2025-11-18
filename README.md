## API Endpoints

The backend API is designed with clear and intuitive endpoints, accessible at `http://127.0.0.1:8000/api/`.

-   **`GET /api/tasks/`**: Retrieves a list of all tasks.
-   **`POST /api/tasks/`**: Creates a new task.
    -   **Request Body (JSON)**:
        ```json
        {
            "title": "string (required)",
            "description": "string (optional)"
        }
        ```
-   **`GET /api/tasks/{id}/`**: Fetches a single task by its unique ID.
-   **`PUT /api/tasks/{id}/`**: Fully updates an existing task (title and description).
    -   **Request Body (JSON)**:
        ```json
        {
            "title": "string (required)",
            "description": "string (required, even if empty)"
        }
        ```
    -   *Note: The `completed` status cannot be changed via `PUT`. Use `PATCH` for that.*
-   **`PATCH /api/tasks/{id}/toggle_completed/`**: Toggles the completion status of a task.
    -   **Request Body (JSON)**:
        ```json
        {
            "completed": true/false (required)
        }
        ```
-   **`DELETE /api/tasks/{id}/`**: Permanently removes a task from the database.

## Setup Instructions

To get this application running on your local machine, please follow these steps carefully.

### Prerequisites

Before you begin, ensure you have the following installed:

-   **Python 3.12.x**: [Download Python](https://www.python.org/downloads/)
-   **Node.js & npm**: [Download Node.js](https://nodejs.org/en/download/) (LTS version recommended)
-   **Git**: [Download Git](https://git-scm.com/downloads)

### Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/DendenCries/Software-Development-Operational-Test-.git
    cd SoftwareDevelopmentOperationalTest
    ```

2.  **Navigate to the backend directory:**
    ```bash
    cd task_manager_backend
    ```

3.  **Create and activate a Python virtual environment:**
    It's crucial to isolate project dependencies.
    ```bash
    python -m venv venv
    # On Windows (PowerShell):
    .\venv\Scripts\activate
    # On macOS/Linux or Git Bash:
    source venv/bin/activate
    ```

4.  **Install backend dependencies:**
    This will install all necessary Python packages.
    ```bash
    pip install -r requirements.txt
    ```
    *(Ensure you've run `pip freeze > requirements.txt` in the activated virtual environment to create this file.)*

5.  **Apply database migrations:**
    This sets up your SQLite database schema.
    ```bash
    python manage.py makemigrations tasks
    python manage.py migrate
    ```

6.  **Run the Django backend server:**
    ```bash
    python manage.py runserver
    ```
    The backend API will now be listening for requests at `http://127.0.0.1:8000/api/`. Keep this terminal window open.

### Frontend Setup

1.  **Open a NEW terminal window.** Keep the backend server running in the first one.

2.  **Navigate to the frontend directory:**
    ```bash
    cd SoftwareDevelopmentOperationalTest/frontend
    ```

3.  **Install frontend dependencies:**
    This will install all packages listed in `package.json`.
    ```bash
    npm install
    # If you prefer yarn:
    # yarn install
    ```

4.  **Run the React development server:**
    ```bash
    npm start
    ```
    The frontend application will automatically open in your web browser at `http://localhost:3000`.

## Running the Application

With both the backend and frontend servers running, simply open your web browser and navigate to `http://localhost:3000`. You can now interact with the Task Manager!

## Screenshots
Here's a look at the Task Manager in action:
