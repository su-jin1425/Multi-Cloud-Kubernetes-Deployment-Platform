import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Enum, UUID
import enum
from app.db.base_class import Base

class CloudProviderEnum(str, enum.Enum):
    AWS = "aws"
    AZURE = "azure"
    GCP = "gcp"

class ClusterStatusEnum(str, enum.Enum):
    PROVISIONING = "provisioning"
    ACTIVE = "active"
    FAILED = "failed"
    TERMINATED = "terminated"

class Cluster(Base):
    __tablename__ = "clusters"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    cluster_name = Column(String, nullable=False)
    cloud_provider = Column(Enum(CloudProviderEnum), nullable=False)
    cluster_region = Column(String, nullable=False)
    cluster_status = Column(Enum(ClusterStatusEnum), default=ClusterStatusEnum.PROVISIONING, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
