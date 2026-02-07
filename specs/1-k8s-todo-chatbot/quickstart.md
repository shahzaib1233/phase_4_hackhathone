# Quickstart Guide: Local Kubernetes Deployment for The Evolution of Todo - Phase IV

**Date**: 2026-01-21
**Feature**: 1-k8s-todo-chatbot

## Prerequisites

Before starting the deployment, ensure you have the following tools installed:

- Docker Desktop with Gordon AI enabled
- Minikube (latest version)
- Helm 3+
- kubectl
- kubectl-ai
- kagent

Verify installations:
```bash
docker --version
minikube version
helm version
kubectl version --client
```

## Step 1: Prepare Your Environment

1. Clone or navigate to your Phase III Todo Chatbot application directory
2. Ensure you have your environment variables ready:
   - BETTER_AUTH_SECRET
   - COHERE_API_KEY (or OPENAI_API_KEY if using OpenAI)
   - DATABASE_URL (Neon PostgreSQL connection string)

## Step 2: Start Minikube Cluster

Start Minikube with the required resources:

```bash
minikube start --driver=docker --cpus=4 --memory=8192
minikube addons enable ingress
```

Verify cluster status:
```bash
kubectl cluster-info
kubectl get nodes
```

## Step 3: Generate Dockerfiles with Gordon AI

Use Gordon AI to generate optimized Dockerfiles for both applications:

### Frontend (Next.js)
```bash
# Navigate to your frontend directory
cd frontend
# Use Gordon AI to generate Dockerfile
gordon generate dockerfile --tech="Next.js 16+ App Router" --security="non-root user" --optimize="multi-stage nginx"
```

### Backend (FastAPI)
```bash
# Navigate to your backend directory
cd ../backend
# Use Gordon AI to generate Dockerfile
gordon generate dockerfile --tech="Python FastAPI uvicorn" --security="non-root user" --optimize="multi-stage" --healthcheck="yes"
```

## Step 4: Build and Load Container Images

Build the container images:

```bash
# Build frontend image
cd frontend
docker build -t todo-frontend:latest .

# Build backend image
cd ../backend
docker build -t todo-backend:latest .
```

Load images into Minikube:

```bash
minikube image load todo-frontend:latest
minikube image load todo-backend:latest
```

## Step 5: Create Kubernetes Secrets

Create a Kubernetes Secret with your environment variables using kubectl-ai:

```bash
kubectl-ai "generate secret manifest" --name="todo-app-secrets" \
  --from-literal="BETTER_AUTH_SECRET='your_auth_secret'" \
  --from-literal="COHERE_API_KEY='your_cohere_api_key'" \
  --from-literal="DATABASE_URL='your_database_url'"
```

Apply the secret:
```bash
kubectl apply -f secret-manifest.yaml
```

## Step 6: Generate Helm Charts with kubectl-ai/kagent

Generate the umbrella Helm chart structure:

```bash
kubectl-ai "generate umbrella helm chart" --name="todo-app" --apps="frontend,backend"
```

Navigate to the generated chart and customize values.yaml:

```bash
cd charts/todo-app
# Edit values.yaml to configure:
# - Image tags to match your built images
# - Replica counts (default 2)
# - Resource requests/limits
# - Environment from secretRef
```

## Step 7: Install the Application

Validate and install the Helm chart:

```bash
helm dependency build .
helm lint .
helm install todo-app . --set image.tag=latest
```

Wait for all pods to be ready:

```bash
kubectl wait --for=condition=Ready pods -l app=todo --timeout=300s
```

## Step 8: Access the Application

Get the Minikube IP and check the ingress:

```bash
minikube ip
kubectl get ingress
```

Access the application at the ingress URL, or use port forwarding:

```bash
kubectl port-forward service/todo-frontend 3000:80
```

## Step 9: Validate the Deployment

Test the application functionality:

1. Open the frontend in your browser
2. Register/login to create an account
3. Add, complete, and delete todos to verify functionality
4. Test the AI chatbot features
5. Check application logs:
   ```bash
   kubectl logs -f deployment/todo-frontend
   kubectl logs -f deployment/todo-backend
   ```

## Troubleshooting

### If pods don't start:
```bash
kubectl get pods
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

### If services aren't accessible:
```bash
kubectl get svc
kubectl get ingress
minikube tunnel  # In a separate terminal
```

### AI tool assistance:
```bash
kubectl-ai "why is deployment not ready" --namespace=default
kagent "analyze cluster health"
```

## Scaling and Management

Scale the application:
```bash
kubectl scale deployment todo-frontend --replicas=3
kubectl scale deployment todo-backend --replicas=2
```

Monitor resources:
```bash
kubectl top pods
kubectl top nodes
```

## Cleanup

To remove the application:
```bash
helm uninstall todo-app
kubectl delete secret todo-app-secrets
```

To stop Minikube:
```bash
minikube stop
```

## Next Steps

1. Optimize resource requests/limits based on actual usage
2. Set up monitoring and alerting
3. Configure horizontal pod autoscaling
4. Implement backup and recovery procedures