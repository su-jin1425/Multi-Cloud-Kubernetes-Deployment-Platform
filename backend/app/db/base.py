# Import all the models, so that Base has them before being
# imported by Alembic
from app.db.base_class import Base
from app.models.user import User
from app.models.cluster import Cluster
from app.models.deployment import Deployment
from app.models.namespace import Namespace
from app.models.monitoring_metric import MonitoringMetric
from app.models.gitops_sync import GitOpsSync
from app.models.infrastructure_job import InfrastructureJob
