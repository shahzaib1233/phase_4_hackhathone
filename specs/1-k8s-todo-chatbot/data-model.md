# Data Model: Local Kubernetes Deployment for The Evolution of Todo - Phase IV

**Date**: 2026-01-21
**Feature**: 1-k8s-todo-chatbot
**Reference**: Phase III Todo Chatbot Application

## 1. Application Entities

### 1.1 Todo Entity
- **Entity Name**: Todo
- **Fields**:
  - id (UUID/string): Unique identifier for the todo item
  - title (string, required): Title of the todo item
  - description (string, optional): Detailed description of the todo
  - completed (boolean): Status indicating completion (default: false)
  - createdAt (timestamp): Timestamp when todo was created
  - updatedAt (timestamp): Timestamp when todo was last updated
  - userId (UUID/string): Foreign key linking to user who owns the todo
- **Validation Rules**:
  - Title must be 1-255 characters
  - Description must be 0-1000 characters if provided
  - userId must correspond to an existing user
- **Relationships**: Belongs to User (many-to-one)

### 1.2 User Entity
- **Entity Name**: User
- **Fields**:
  - id (UUID/string): Unique identifier for the user
  - email (string, required, unique): User's email address
  - password_hash (string, required): Hashed password for authentication
  - created_at (timestamp): Timestamp when user account was created
- **Validation Rules**:
  - Email must be valid email format
  - Email must be unique across all users
  - Password hash must exist and be properly formatted
- **Relationships**: Has many Todos (one-to-many)

### 1.3 Session Entity
- **Entity Name**: Session
- **Fields**:
  - id (UUID/string): Unique identifier for the session
  - user_id (UUID/string): Foreign key linking to user
  - token (string, required): JWT token value
  - expires_at (timestamp): Expiration timestamp for the token
- **Validation Rules**:
  - Token must be valid JWT format
  - expires_at must be in the future
  - user_id must correspond to an existing user
- **Relationships**: Belongs to User (many-to-one)

## 2. Kubernetes Configuration Entities

### 2.1 Deployment Configuration
- **Entity Name**: Deployment
- **Fields**:
  - name (string): Name of the deployment (e.g., todo-frontend, todo-backend)
  - replicas (int): Number of pod replicas (default: 2)
  - image (string): Container image reference
  - resources (object): Resource requests and limits for CPU/Memory
  - envFrom (array): List of sources for environment variables
  - ports (array): Container port configurations
  - readinessProbe (object): Health check for readiness
  - livenessProbe (object): Health check for liveness
  - startupProbe (object): Health check for startup

### 2.2 Service Configuration
- **Entity Name**: Service
- **Fields**:
  - name (string): Name of the service
  - type (string): Service type (ClusterIP, NodePort, LoadBalancer)
  - selector (object): Labels to select pods for the service
  - ports (array): Port mappings for the service

### 2.3 Ingress Configuration
- **Entity Name**: Ingress
- **Fields**:
  - name (string): Name of the ingress resource
  - host (string): Hostname for the ingress rule
  - path (string): Path pattern for routing
  - serviceName (string): Name of the service to route to
  - servicePort (int/string): Port on the service

### 2.4 Secret Configuration
- **Entity Name**: Secret
- **Fields**:
  - name (string): Name of the secret
  - type (string): Type of secret (Opaque for generic)
  - data (object): Key-value pairs of sensitive data (base64 encoded)
  - keys: BETTER_AUTH_SECRET, COHERE_API_KEY, DATABASE_URL

## 3. State Transitions

### 3.1 Todo State Transitions
- **Initial State**: Created (completed: false)
- **Transition 1**: Mark as Complete → (completed: true)
- **Transition 2**: Mark as Incomplete → (completed: false)
- **Transition 3**: Delete → (removed from database)

### 3.2 Pod State Transitions (Kubernetes)
- **Initial State**: Pending
- **Transition 1**: Pending → ContainerCreating
- **Transition 2**: ContainerCreating → Running
- **Transition 3**: Running → Terminating (on deletion/scale-down)
- **Transition 4**: Failed → Running (on auto-restart)

## 4. Validation Rules

### 4.1 Business Logic Validation
- Users can only access their own todos (enforced by backend)
- Todos must have a valid associated user
- Authentication required for all todo operations

### 4.2 Kubernetes Resource Validation
- Resource requests must be less than or equal to limits
- Container images must exist in registry
- Environment variables must be properly configured
- Health checks must pass for pod readiness

## 5. Relationships

### 5.1 Application Data Relationships
- User (1) : Todo (Many) - Users have many todos
- Session (Many) : User (1) - Many sessions can belong to one user

### 5.2 Kubernetes Resource Relationships
- Deployment (1) : Pod (Many) - One deployment manages many pods
- Service (1) : Pod (Many) - One service routes to many pods
- Ingress (1) : Service (1) - One ingress rule points to one service
- Secret (1) : Deployment (Many) - One secret can be used by many deployments