# Demo Script: Watch Me Deploy, Break, Heal with AI

## Introduction
Welcome to the demonstration of the AI-powered Kubernetes deployment for the Todo Chatbot application. This demo showcases cloud-native deployment patterns using AI-generated infrastructure as code.

## Prerequisites
- Docker Desktop with sufficient resources (recommended: 4 CPUs, 8GB RAM)
- Minikube, Helm 3+, kubectl, kubectl-ai installed
- Gordon AI for Dockerfile generation
- kagent for cluster analysis (if available)

## Demo Steps

### Step 1: Containerization with AI
```bash
# Generate optimized Dockerfiles using Gordon AI
cd frontend
gordon generate dockerfile --tech="Next.js 16+ App Router" --security="non-root user" --optimize="multi-stage nginx"
cd ../backend
gordon generate dockerfile --tech="Python FastAPI uvicorn" --security="non-root user" --optimize="multi-stage" --healthcheck="yes"
```

### Step 2: Build and Load Images
```bash
# Build container images
cd frontend
docker build -t todo-frontend:latest .
cd ../backend
docker build -t todo-backend:latest .

# Load images to minikube
minikube image load todo-frontend:latest
minikube image load todo-backend:latest
```

### Step 3: Generate Helm Chart with AI
```bash
# Generate production-ready Helm chart using kubectl-ai
kubectl-ai "generate umbrella helm chart" --name="todo-app" --apps="frontend,backend"
```

### Step 4: Deploy to Kubernetes
```bash
# Install the application
helm install todo-app charts/todo-app --set image.tag=latest

# Wait for pods to be ready
kubectl wait --for=condition=Ready pods -l app=todo --timeout=300s
```

### Step 5: Observe Resilience
```bash
# Delete a pod to demonstrate auto-healing
kubectl delete pod -l app=todo-frontend

# Watch the pod get recreated automatically
kubectl get pods -w
```

### Step 6: AI-Assisted Troubleshooting
```bash
# Use kubectl-ai to diagnose issues
kubectl-ai "diagnose why deployment is not ready" --namespace=default

# Use kagent for cluster analysis
kagent "analyze cluster health"
```

## Expected Outcomes
- Application deploys successfully to Minikube
- Pods recover automatically after deletion
- All services remain accessible during healing
- AI tools provide helpful diagnostics

## Key Benefits Demonstrated
- AI-powered infrastructure generation
- Self-healing capabilities
- Resilient deployment patterns
- Observability and troubleshooting
- Cloud-native best practices

## Conclusion
This demonstration showcases how AI tools can accelerate cloud-native development while maintaining enterprise-grade reliability and resilience. The Todo Chatbot application runs seamlessly in Kubernetes with intelligent automation handling deployment, scaling, and recovery operations.