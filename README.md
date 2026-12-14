# Multi-Cloud Kubernetes Deployment Platform

A multi-tenant control plane for provisioning, scaling, and monitoring Kubernetes clusters across **AWS EKS**, **Azure AKS**, and **Google Cloud GKE** with **Terraform** infrastructure generation, **ArgoCD** GitOps workflows, **FinOps** cost estimation, and **Prometheus/Grafana** telemetry.

**Live Demo:** [https://multi-cloud-kubernetes-deployment-platform.vercel.app/](https://multi-cloud-kubernetes-deployment-platform.vercel.app/)


## Architecture

```mermaid
graph TD
    subgraph Client ["Frontend (Next.js 16 + React 19 + Zustand)"]
        UI[Dashboard UI]
        Modes["Entry Modes: Team RBAC · Stateless BYOK · Browser Sandbox"]
        UI --- Modes
    end

    subgraph ControlPlane ["Backend Control Plane (FastAPI)"]
        API[REST API & Auth Middleware]
        PublicAPI["Stateless BYOK API (/api/public)"]
        Engine[Core Provisioning & Telemetry Engine]
        MetricsEndpoint["/metrics (Prometheus Exporter)"]
        API --> Engine
        PublicAPI --> Engine
        Engine --> MetricsEndpoint
    end

    subgraph AsyncLayer ["Data & Async Task Execution"]
        DB[(PostgreSQL / SQLite)]
        Redis[(Redis Broker)]
        Celery[Celery Workers]
        API --> DB
        API --> Redis
        Redis --> Celery
        Celery --> DB
    end

    subgraph Runtime ["Cluster Execution & IaC"]
        Engine --> TF["Terraform HCL Generator (EKS / AKS / GKE)"]
        Engine --> Helm["Helm Values & Pod Log Synthesizer"]
        Celery --> Exec{EXECUTION_MODE}
        Exec -->|simulation| Sim[Simulated Runtime]
        Exec -->|local| K3d[Local k3d Clusters]
    end

    subgraph Observability ["Monitoring Stack"]
        Prom[Prometheus] -->|Scrapes /metrics| MetricsEndpoint
        Grafana[Grafana] -->|Visualizes| Prom
    end

    UI -->|JWT Bearer / X-User-API-Key| API
    UI -->|X-User-API-Key| PublicAPI

```

## Key Features

* **Multi-Cloud Cluster Lifecycle:** Provision, scale (1–10 worker nodes), inspect generated Terraform HCL (`aws_eks_cluster`, `azurerm_kubernetes_cluster`, `google_container_cluster`), and destroy clusters across AWS, Azure, and GCP.
* **Three Workspace Modes:**
* **Team Login (RBAC):** JWT-authenticated multi-tenant workspace supporting a 3-tier hierarchy (`super_admin` → `admin` → `user`) with strict organization-level isolation and audit logging.
* **Stateless BYOK (Bring Your Own Key):** Authenticate via `X-User-API-Key` against `/api/public/*` endpoints to generate Terraform HCL, Helm manifests, and telemetry without persisting tenant records in the database.
* **Browser Sandbox:** Zero-backend interactive mode backed by Zustand and local mock state (`mockSandbox.js`) for testing cluster scaling, FinOps charts, and GitOps rollbacks immediately.


* **ArgoCD GitOps Workflows:** Deploy Git repositories to target clusters, trigger revision re-syncs, roll back to previous revisions, inspect generated `values.yaml` Helm configurations, and stream simulated pod health logs.
* **FinOps & SLA Telemetry:** Real-time monthly spend calculation per cloud provider alongside SVG telemetry charts tracking CPU (>60% `WARNING`), Memory (>70% `CRITICAL`), and single-node High Availability alerts.
* **Dual Runtime Execution:** Run in `simulation` mode by default or switch `EXECUTION_MODE=local` to spin up real local Kubernetes clusters via `k3d`.
* **Observability & CI:** Native `/metrics` Prometheus scrape endpoint wired into Docker Compose with Prometheus and Grafana, plus GitHub Actions CI running `pytest` on pushes and pull requests to `main`.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js 16.5, React 19, Zustand 5, Custom CSS / SVG Telemetry Charts |
| **Backend** | Python 3.11, FastAPI, SQLAlchemy, Pydantic, PyJWT, Passlib (`bcrypt`) |
| **Async & Data** | PostgreSQL 16 (SQLite fallback for local/tests), Celery, Redis 7 |
| **IaC & GitOps** | Terraform HCL templates (`terraform/`), ArgoCD workflow simulation, Helm values generator |
| **Observability** | Prometheus, Grafana (`observability/prometheus.yml`) |
| **DevOps & CI** | Docker, Docker Compose, GitHub Actions, Pytest |

## Project Structure

```text
.
├── .github/workflows/ci.yml      # GitHub Actions backend pytest pipeline
├── backend/
│   ├── app/
│   │   ├── core/engine.py        # Cluster specs, Terraform/Helm generators, cost & alert logic
│   │   ├── auth.py               # JWT creation/verification & 3-tier RBAC guards
│   │   ├── celery_app.py         # Asynchronous cluster provisioning & GitOps sync tasks
│   │   ├── database.py           # SQLAlchemy engine & session setup (Postgres/SQLite)
│   │   ├── main.py               # Authenticated REST API & Prometheus /metrics endpoint
│   │   ├── models.py             # User, Cluster, Deployment, and AuditLog ORM models
│   │   └── public_routes.py      # Stateless BYOK (/api/public) routes
│   ├── tests/test_platform.py    # Pytest suite covering RBAC, scaling, GitOps, and BYOK
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/                  # Next.js App Router page & global styles
│   │   ├── components/           # TelemetryCharts (KPIs, CPU/Mem SVG chart, FinOps bars)
│   │   ├── data/mockSandbox.js   # Browser sandbox state & local generators
│   │   └── store/usePlatformStore.js # Zustand state management
│   ├── Dockerfile
│   └── package.json
├── observability/
│   └── prometheus.yml            # Prometheus scrape configuration
├── terraform/                    # Reference Terraform modules for EKS, AKS, and GKE
│   ├── aws-eks/main.tf
│   ├── azure-aks/main.tf
│   └── gcp-gke/main.tf
└── docker-compose.yml            # Full-stack orchestration (API, Worker, UI, DB, Redis, Monitoring)

```

## Getting Started

### Option 1: Try the Live Hosted Demo

Open [https://multi-cloud-kubernetes-deployment-platform.vercel.app/](https://multi-cloud-kubernetes-deployment-platform.vercel.app/) and select **Sandbox** to test cluster scaling, FinOps charts, and GitOps rollbacks directly in your browser.

---

### Option 2: Full Stack with Docker Compose (Recommended)

Spin up PostgreSQL, Redis, FastAPI backend, Celery worker, Next.js frontend, Prometheus, and Grafana:

```bash
docker-compose up --build

```

#### Service Endpoints & Default Credentials

| Service | URL | Credentials / Notes |
| --- | --- | --- |
| **Frontend Dashboard** | `http://localhost:3000` | Default Super Admin: `admin` / `admin1234` |
| **FastAPI Backend & Docs** | `http://localhost:8000/docs` | Interactive Swagger UI |
| **Prometheus Metrics** | `http://localhost:8000/metrics` | Raw Prometheus exposition format |
| **Prometheus UI** | `http://localhost:9090` | Scrapes `backend:8000` every 15s |
| **Grafana** | `http://localhost:3001` | `admin` / `admin` |

---

### Option 3: Local Manual Setup (Without Docker)

#### 1. Backend (FastAPI)

Defaults to a local SQLite database (`sqlite:///./platform.db`) and falls back to FastAPI `BackgroundTasks` if Redis/Celery is not running:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

```

*(Optional)* Start the Celery worker if you have a local Redis instance running:

```bash
celery -A app.celery_app.celery_app worker --loglevel=info

```

#### 2. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev

```

## Configuration (Environment Variables)

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | `sqlite:///./platform.db` | Database connection string (`postgresql://...` in Docker) |
| `REDIS_URL` | `redis://localhost:6379/0` | Celery broker and result backend URL |
| `JWT_SECRET` | `dev-secret` | Secret key used to sign HS256 JWT tokens |
| `SUPER_ADMIN_USERNAME` | `admin` | Initial seeded Super Admin username |
| `SUPER_ADMIN_PASSWORD` | `admin1234` | Initial seeded Super Admin password |
| `EXECUTION_MODE` | `simulation` | `simulation` (mock runtime) or `local` (provisions real `k3d` clusters if installed) |
| `CORS_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Comma-separated allowed frontend origins |
| `NEXT_PUBLIC_API_URL` | `http://127.0.0.1:8000` | Backend API base URL consumed by the Next.js frontend |


## API Overview

* **Authentication & RBAC:**
* `POST /api/auth/login` — Authenticate and receive a 24-hour JWT token.
* `GET/POST/DELETE /api/super-admin/admins` — Manage tenant organization admins (`super_admin` only).
* `GET/POST/DELETE /api/admin/children` — Manage workspace members within an organization (`admin` or `super_admin`).


* **Clusters & IaC:**
* `GET/POST /api/clusters` — List tenant clusters with monthly FinOps cost or provision a new cluster.
* `PATCH /api/clusters/{id}/scale` — Scale cluster worker nodes (`1–10`).
* `GET /api/clusters/{id}/terraform` — Generate Terraform HCL (`main.tf`) for the cluster.
* `DELETE /api/clusters/{id}` — Tear down cluster and associated workloads.


* **GitOps Deployments:**
* `GET/POST /api/deployments` — List or create ArgoCD application deployments.
* `POST /api/deployments/{id}/sync` & `POST /api/deployments/{id}/rollback` — Increment or roll back deployment revisions.
* `GET /api/deployments/{id}/helm` & `GET /api/deployments/{id}/logs` — Retrieve generated Helm `values.yaml` and pod health logs.


* **Observability & Public BYOK:**
* `GET /api/metrics`, `GET /api/alerts`, `GET /api/logs`, `GET /metrics` — Telemetry, SLA alerts, audit trail, and Prometheus metrics.
* `POST /api/public/*` — Stateless cluster, deployment, and telemetry endpoints authenticated via `X-User-API-Key`.

## Running Tests

Run the backend test suite using `pytest`:

```bash
cd backend
python -m pytest -v

```
