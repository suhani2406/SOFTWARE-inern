# System Monitoring Agent

## Overview

This project is a lightweight System Monitoring Agent built using Node.js and Express. It periodically collects system metrics every 5 seconds and exposes them through a REST API while also saving them to a JSON file.

---

## Features

- CPU Usage Monitoring
- Memory Usage Monitoring
- Disk Usage Monitoring
- Network Usage (Bytes Sent & Received)
- System Uptime
- REST API Endpoint
- Automatic JSON File Storage
- Health Check Endpoint
- Docker Support

---

## Technologies Used

- Node.js
- Express.js
- systeminformation
- Docker

---

## Project Structure

```
system-monitor-agent/
│
├── data/
│   └── metrics.json
├── routes/
│   └── metrics.js
├── services/
│   └── monitor.js
├── server.js
├── package.json
├── README.md
├── Dockerfile
└── .gitignore
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Run the application

```bash
node server.js
```

---

## API Endpoints

### GET /

Returns a simple message indicating that the server is running.

### GET /metrics

Returns the latest system metrics including:

- CPU Usage
- Memory Usage
- Disk Usage
- Network Usage
- System Uptime

### GET /health

Returns the application health status.

---

## Architecture

The application follows a simple layered architecture:

- **server.js** initializes the Express server.
- **routes/** defines API endpoints.
- **services/** collects system metrics.
- **data/** stores the latest metrics in JSON format.

---

## Assumptions

- Metrics are collected every 5 seconds.
- The latest metrics are stored in `metrics.json`.
- The application runs on a local machine.

---

## Future Improvements

- Store historical metrics in a database.
- Add authentication.
- Build a frontend dashboard.
- Push metrics to a cloud backend.
- Generate AI-based health summaries.
- Add unit and integration tests.
