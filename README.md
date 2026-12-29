# API Gateway — FreightFlow Platform

Spring Cloud Gateway (WebFlux) acting as the **single entry point** for all client requests from the React frontend to the backend microservices via Eureka load balancing (`lb://`).

## Student Information

| Field | Value |
| :--- | :--- |
| **Student Name** | `R.M.M.K Rathnayaka` |
| **Google Classroom Name** | `GDSE73` |
| **Student Number** | `241731055` |
| **Student Email** | `rathnayakamalindi7@gmail.com` |
| **Cloud Project / Account ID** | `e0579be9-82be-4afb-a97d-f737c53ac7d0` |
| **GitHub Username** | `Malindi-kaveesha` |

## Project Description

- Part of the **ITS2130 - Enterprise Cloud Architecture (HDSE 73/74)** final project (**FreightFlow**).
- Runs on port `8080` and routes:
  - `/api/shipments/**`, `/api/containers/**`, `/api/rates/**`, `/api/reports/**` → `lb://shipment-service`
  - `/api/auth/**`, `/api/users/**`, `/api/customers/**`, `/api/bookings/**` → `lb://booking-service`
  - `/api/documents/**` → `lb://document-service`
- Deployed on **Microsoft Azure VMs / VMSS (IaaS)** with Auto Scaling across Availability Zones 1 & 2 behind a Public Azure Load Balancer and managed by **PM2**.

## Technology Stack

- **Java 25** (Eclipse Temurin)
- Spring Boot `3.5.9` & Spring Cloud `2025.0.0` (`spring-cloud-starter-gateway-server-webflux`, LoadBalancer, Eureka Client, Config Client)
- Spring Boot Actuator (`/actuator/health`)
- PM2 Process Manager

## Setup / Getting Started

```bash
# Build from the backend-platform parent repository (with submodules)
git clone --recurse-submodules https://github.com/Malindi-kaveesha/backend-platform.git
cd backend-platform
mvn clean package -DskipTests -pl api-gateway

# Run with PM2 (production Azure VM)
sudo mkdir -p /var/log/pm2 && sudo chown $USER:$USER /var/log/pm2
pm2 start api-gateway/ecosystem.config.js
pm2 save
```

Health check: `http://localhost:8080/actuator/health`

> **GitHub About Section:** Set a clear short description in this repository's GitHub **About** panel.
