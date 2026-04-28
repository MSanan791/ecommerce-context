# 🎸 PunkForge

PunkForge is a smart, AI-driven e-commerce aggregator. It replaces manual tab-scrolling with an intelligent shopping agent that fetches real-time PC component data, compares specifications, and provides justified recommendations based on user budget and intent.

## 🏗️ Architecture

This project utilizes a mono-repo structure with three distinct microservices:
* **The Client (`/client`):** React + Vite frontend (Port 5173).
* **The Server (`/server`):** Node.js + Express API orchestrator (Port 3000).
* **The Brain (`/brain`):** Python + FastAPI microservice for AI logic (Port 8000).
* **The Database:** PostgreSQL running via Docker (Port 5433).

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v18+)
* [Python](https://www.python.org/downloads/) (v3.8+)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Must be running)
* Git

---

## 🚀 Local Setup & Initialization

Follow these steps in order to boot up the complete PunkForge stack locally.

### 1. The Database (Docker)
We use Docker to ensure everyone has the exact same database environment without local conflicts. 

 1. Open Docker Desktop and ensure the engine is running (Green indicator).
 2. Open a terminal in the root `punkforge/` directory.
 3. Run the following command to download and start the PostgreSQL container:
   ```bash
   docker-compose up -d
   ```
(Note: The database is intentionally mapped to port 5433 to avoid conflicts with any existing local PostgreSQL installations).

### 2. The Server (Node.js Orchestrator)
The server handles user sessions, database interactions, and routes messages to the AI Brain.

Open a new terminal and navigate to the server folder:

```Bash
cd server
```
Install the Node dependencies:

```Bash
npm install
```
Create a .env file in the server/ directory and add the following database credentials:


```Code snippet
PORT=3000
DB_USER=admin
DB_PASSWORD=password123
DB_HOST=127.0.0.1
DB_PORT=5433
DB_NAME=punkforge
```
Start the development server:

Bash
npm run dev
You should see "🚀 Server is listening" and "🗄️ PostgreSQL Connected" in the terminal.

### 3. The Brain (FastAPI AI Agent)
The brain handles all LLM reasoning and SerpApi data fetching.

Open a new terminal and navigate to the brain folder:


```Bash
cd brain
Create a virtual environment:

Windows: python -m venv venv

Mac/Linux: python3 -m venv venv

Activate the virtual environment:

Windows: venv\Scripts\activate

Mac/Linux: source venv/bin/activate
```

Install the Python dependencies:

```Bash
pip install -r requirements.txt
```
Start the FastAPI server:

```Bash
uvicorn main:app --reload --port 8000
```
You should see "Application startup complete." in the terminal.

### 4. The Client (React Frontend)
The user interface.

Open a new terminal and navigate to the client folder:

```Bash
cd client
```
Install the React dependencies:

```Bash
npm install
```
Start the Vite development server:

```Bash
npm run dev
```
Open your browser and navigate to http://localhost:5173.

🧪 Testing the Stack
To verify the Node-to-Python bridge is working, you can send a POST request to http://localhost:3000/api/chat with the following JSON body:

```JSON
{
  "message": "I am looking for a 1440p gaming CPU"
}
```
You should receive a 200 OK response with a simulated product recommendation.


***

Once you commit this and push it up to your repository, your Scrum Master and Dev 3 will have zero excuses for not getting their environments running perfectly on the first try. 

Now that our documentation is tight, where are we heading next? Do you want to jump into the `client/` folder and start building out the React chat UI, or do you want to stay in the backend and write the PostgreSQL tables to actually save our chat histories?