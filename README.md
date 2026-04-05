# E-Commerce Microservices Application

A production-ready microservices application demonstrating CI/CD with Docker, Jenkins, and Kubernetes. Built for a B.Tech DevOps project.

## Architecture

This project consists of 4 independent containerized microservices:
- **Frontend Service (Port 3000):** An interactive React.js Flipkart-clone UI.
- **User Service (Port 3001):** Manages user login and registration.
- **Product Service (Port 3002):** Manages product catalog and mock data.
- **Order Service (Port 3003):** Manages order placement logic.

Each backend service is built using Node.js/Express. The frontend is built using React (Vite). All services are containerized using Docker and deployed using Kubernetes NodePort.

## Setup Instructions

### 1. Local Development (Docker Compose)
To run the project locally without Kubernetes:
```bash
# Build and start all microservices
docker-compose up --build -d

# Check running containers
docker-compose ps
```

### 2. Kubernetes Deployment (Minikube)
Ensure Minikube is running:
```bash
minikube start
```
Deploy the manifests:
```bash
kubectl apply -f k8s/
```
Verify the pods and services:
```bash
kubectl get pods
kubectl get svc
```
Access the services using Minikube IP:
```bash
minikube ip
# e.g., http://<MINIKUBE_IP>:30001/users
```

## API Endpoints

### User Service
- `GET /users` - List all users
- `POST /users/login` - Login with `{"username": "Alice"}`

### Product Service
- `GET /products` - List all products

### Order Service
- `GET /orders` - List all orders
- `POST /orders` - Place order `{"userId": 1, "productId": 101}`
