<!-- SYNC IMPACT REPORT:
Version change: 1.0.0 → 4.0.0
Modified principles: N/A (completely new constitution for Phase IV)
Added sections: Project Overview, Core Containerization Requirements, Helm Charts, Minikube Cluster, AI Tool Integration, Security & Observability, Quality & Conventions for K8s
Removed sections: Previous Phase II specific sections
Templates requiring updates: ✅ Updated
Follow-up TODOs: None
-->

# Project Constitution – Phase IV: Cloud-Native Local Deployment

## 1. Project Overview

A production-grade, cloud-native deployment of the AI Todo Chatbot system (evolved from Phase III) running locally on Minikube. This represents a full transformation from a traditional web application to a resilient, observable, and scalable containerized system that simulates enterprise cloud deployment patterns.

Current phase: Phase IV – Transform into a local cloud-native Kubernetes deployment with containerization, orchestration, and intelligent automation.

## 2. Core Principles (Non-Negotiable)

- **AI-First Infrastructure Generation**: All Kubernetes manifests, Helm charts, and Dockerfiles MUST be generated exclusively by AI tools (Gordon, kubectl-ai, kagent). Manual YAML authoring is forbidden during the hackathon.
- **Spec-Driven Infrastructure**: All infrastructure changes MUST start from and strictly follow specifications in /specs/. No infrastructure is deployed without an updated spec.
- **Local-First Deployment**: All deployments MUST run on local Minikube cluster only. No cloud providers (EKS/GKE/AKS) or external services are allowed.
- **Containerization Mandatory**: Both frontend (Next.js) and backend (FastAPI + AI services) MUST be containerized using optimized multi-stage Dockerfiles.
- **Immutable Infrastructure**: Kubernetes resources are treated as immutable. Changes require new deployments, not in-place modifications.
- **Single Source of Truth**: The /specs/ folder and this CONSTITUTION.md are the only sources of truth for requirements and architecture.

## 3. Core Containerization Requirements

- **Multi-Stage Dockerfiles**: Both frontend and backend MUST use optimized multi-stage builds with security scanning integrated.
- **Gordon AI Integration**: Dockerfile generation MUST leverage Gordon AI for best practices and security optimization.
- **Security Scanning**: All containers MUST pass security vulnerability scans before deployment.
- **Minimal Base Images**: Use minimal base images (alpine, distroless) to reduce attack surface.
- **Environment Variables**: Secrets (BETTER_AUTH_SECRET, COHERE_API_KEY, DATABASE_URL) MUST be managed via Kubernetes Secrets, not baked into images.

## 4. Technology Stack (Locked)

| Layer          | Technology                          | Version/Notes                     |
|----------------|-------------------------------------|-----------------------------------|
| Container Runtime | Docker Desktop (Gordon AI enabled) | Latest stable                     |
| Orchestration  | Kubernetes                           | Minikube (local)                  |
| Package Manager | Helm                                 | 3.x+                              |
| CLI Tools      | kubectl, kubectl-ai, kagent          | Latest stable                     |
| Frontend       | Next.js (containerized)              | 16+ (App Router)                  |
| Backend        | Python FastAPI (containerized)       | Latest stable                     |
| Database       | Neon Serverless PostgreSQL           | Managed via Kubernetes Secrets    |
| Authentication | Better Auth (with JWT plugin)        | Containerized with shared secret  |
| Development    | Spec-Kit Plus + Claude Code agents   | /agents/ and /skills/ libraries   |

No additional frameworks, libraries, or tools may be introduced without amending this constitution.

## 5. Helm Charts Architecture

- **Umbrella Chart Structure**: Single umbrella chart with subcharts for frontend, backend, and supporting components.
- **Production-Ready Templates**: Deployments with replicas, resource limits/requests, readiness/liveness probes, HPA capability.
- **Values Configuration**: Centralized values.yaml with environment-specific overrides.
- **Template Resources**: Deployments, Services, Ingress, ConfigMaps, Secrets, PodDisruptionBudgets where applicable.
- **Versioning**: Semantic versioning for chart releases with proper rollback capabilities.

## 6. Minikube Cluster Specifications

- **Driver**: Docker driver for optimal performance and compatibility
- **Addons**: Ingress addon MUST be enabled for external access
- **Resource Allocation**: Sufficient CPU/RAM for multi-container orchestration
- **Access Methods**: Ingress-enabled access as primary, port-forward as fallback
- **Tunnel Support**: Proper tunnel configuration for external access when needed

## 7. AI Tool Integration Mandates

- **Gordon AI**: Primary tool for Dockerfile generation and optimization
- **kubectl-ai**: AI-powered kubectl command generation and troubleshooting
- **kagent**: Intelligent Kubernetes resource management and scaling
- **Intelligent Troubleshooting**: All cluster issues MUST be approached using AI tools first before manual intervention

## 8. Security & Observability Rules

- **Kubernetes Secrets**: All sensitive data stored as Kubernetes Secrets with least-privilege RBAC
- **Network Policies**: Implement network segmentation between components
- **Pod Security Standards**: Enforce baseline security standards for all pods
- **Observability Stack**: Full logging, event monitoring, pod status visibility
- **Resilience Patterns**: Self-healing, automated restarts, graceful shutdown handling
- **Health Checks**: Mandatory readiness and liveness probes for all deployments

## 9. Quality & Conventions for K8s

- **Declarative Configuration**: All infrastructure as code with version control
- **Resource Naming**: Consistent naming conventions following Kubernetes best practices
- **Labels & Annotations**: Proper metadata for resource identification and management
- **Monitoring**: Comprehensive metrics collection and alerting setup
- **Backup Strategy**: Configuration backup for disaster recovery
- **Performance**: Optimized resource requests/limits for cost-efficiency
- **Documentation**: Inline documentation for all custom configurations

## 10. Development Workflow

1. Update or create spec for infrastructure changes
2. Generate Dockerfiles using Gordon AI
3. Create Helm charts using AI tools and kagent
4. Deploy to Minikube with ingress configuration
5. Validate with observability and resilience testing
6. Iterate using kubectl-ai for troubleshooting and optimization

## 11. Success Criteria

- Successful containerization of both frontend and backend with multi-stage Dockerfiles
- Production-ready Helm charts deployed on Minikube with ingress
- Full observability and resilience demonstrated
- AI tools (Gordon, kubectl-ai, kagent) actively used for all operations
- Enterprise-grade deployment feel with fast startup and graceful shutdown
- Zero manual YAML writing - all AI-generated

## Governance

This constitution is the governing document for the Todo Chatbot Cloud-Native Local Deployment Phase IV project. All development and deployment activities must comply with the principles and constraints outlined above. Any changes to this constitution require explicit approval from project leadership and must be documented with appropriate versioning. The constitution supersedes all other development practices and guidelines.

**Version**: 4.0.0 | **Ratified**: 2026-01-21 | **Last Amended**: 2026-01-21