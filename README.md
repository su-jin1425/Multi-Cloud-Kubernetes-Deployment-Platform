# Multi-Cloud Kubernetes Deployment Platform

An enterprise-grade internal platform for deploying, orchestrating, and monitoring Kubernetes workloads across AWS EKS, Azure AKS, and Google Cloud GKE. This platform automates infrastructure provisioning, enforces GitOps deployment workflows, and provides centralized monitoring, effectively reducing deployment time and improving infrastructure visibility.

## Architecture

The platform architecture is designed to be highly available, scalable, and secure.

```mermaid
graph TD
    subgraph Control Plane
        UI[Next.js Dashboard UI]
        API[FastAPI Gateway]
        UI -->|REST/JWT| API
    end

    subgraph Backend Services
        API --> Auth[Authentication Service]
        API --> K8sMgr[Kubernetes Mgmt Service]
        API --> GitOpsSvc[GitOps Service]
        API --> InfraSvc[Infrastructure Svc]
        API --> MonSvc[Monitoring Svc]
    end

    subgraph Data Layer
        Auth --> DB[(PostgreSQL)]
        K8sMgr --> DB
        InfraSvc --> Redis[(Redis)]
        Redis --> Celery[Celery Workers]
    end

    subgraph Orchestration & Automation
        Celery --> TF{Terraform CLI}
        TF -->|Provisions| EKS[AWS EKS]
        TF -->|Provisions| AKS[Azure AKS]
        TF -->|Provisions| GKE[GCP GKE]
        
        GitOpsSvc --> ArgoCD[ArgoCD]
        ArgoCD -->|Syncs| Repos[Git Repositories]
        ArgoCD -->|Deploys| Helm[Helm Charts]
        Helm --> EKS
        Helm --> AKS
        Helm --> GKE
    end

    subgraph Observability Stack
        Prometheus[Prometheus] -->|Scrapes Metrics| EKS
        Prometheus -->|Scrapes Metrics| AKS
        Prometheus -->|Scrapes Metrics| GKE
        Loki[Loki] -->|Aggregates Logs| EKS
        Grafana[Grafana] -->|Visualizes| Prometheus
        Grafana -->|Visualizes| Loki
        MonSvc --> Grafana
    end
```

## Features

- **Multi-cloud Kubernetes Orchestration:** Abstracted APIs and interfaces for deploying consistently across AWS, Azure, and GCP.
- **GitOps Deployment Workflows:** Integrated ArgoCD and Helm capabilities to ensure declarative environment synchronization.
- **Terraform Infrastructure Automation:** Isolated modular templates for zero-touch cloud provisioning.
- **Centralized Monitoring:** Pre-configured Prometheus and Grafana instances dynamically scaling with cluster loads.
- **Asynchronous Task Execution:** Celery and Redis powering non-blocking infrastructure jobs.

## Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS, Zustand
- **Backend:** Python, FastAPI, SQLAlchemy, PostgreSQL, Celery, Redis
- **DevOps:** Kubernetes, Helm, ArgoCD, Docker
- **IaC:** Terraform
- **Monitoring:** Prometheus, Grafana, Loki

## Getting Started

Refer to the `docker-compose.yml` file to spin up the local development stack:
```bash
docker-compose up --build
```