# XRay Demo Service

XRay Demo is a backend service built with [NestJS](https://nestjs.com/) that demonstrates real-time device data ingestion, storage, and retrieval using MongoDB and RabbitMQ. It provides RESTful APIs for device data management and integrates Swagger for API documentation.

## Features

- **Device Data Ingestion:** Receives device telemetry via RabbitMQ and stores it in MongoDB.
- **REST API:** Exposes endpoints for creating and retrieving device data.
- **Swagger Documentation:** Interactive API docs available at `/docs`.
- **Dockerized:** Easily deployable with Docker and Docker Compose.
- **Validation & DTOs:** Uses class-validator and DTOs for robust input validation.
- **Modular Architecture:** Organized into modules for signal processing, storage, and messaging.

## Technologies

- [NestJS](https://nestjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [RabbitMQ](https://www.rabbitmq.com/)
- [Swagger](https://swagger.io/)
- [Docker](https://www.docker.com/)
- [Jest](https://jestjs.io/) (for testing)

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
MONGODB_URL=mongodb://admin:admin@mongodb:27017/xray
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
PORT=3000
```

### Running with Docker Compose

Start all services (API, MongoDB, RabbitMQ, Mongo Express):

```bash
docker-compose up --build
```

* API: http://localhost:3000/api
* Swagger Docs: http://localhost:3000/docs
* Mongo Express: http://localhost:8081
* RabbitMQ Management: http://localhost:15672

### Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run start:dev
```

##Testing

Run unit and integration tests:

```bash
npm test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## API Endpoints

### Signal

- **POST `/api/signal`**
  - Create device data.
  - **Request Body:**
    ```json
    {
      "deviceId": "string",
      "deviceName": "string",
      "desc": "string",
      "data": [
        { "time": 123456789, "x": 35.6895, "y": 51.3890, "speed": 10 }
      ]
    }
    ```
  - **Response:** Created device data object.

- **GET `/api/signal`**
  - Retrieve all devices and their data.
  - **Response:** Array of device data objects.

### Root

- **GET `/api/`**
  - Health check endpoint.
  - **Response:** `"silence

# Development Notes

* MongoDB and RabbitMQ connection URLs are configurable via `.env`.
* Device and DeviceData schemas are defined in `src/storage/schemas/Device.schema.ts` and `src/storage/schemas/DeviceData.schema.ts`.
* RabbitMQ message consumption is handled in `src/signal/signal.service.ts`.
* DTOs for API requests are defined in `src/signal/dto/signalCreate.dto.ts`.