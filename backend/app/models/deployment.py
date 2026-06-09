import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, UUID
from app.db.base_class import Base

class Deployment(Base):
    __tablename__ = "deployments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    cluster_id = Column(UUID(as_uuid=True), ForeignKey("clusters.id"), nullable=False)
    deployment_name = Column(String, nullable=False)
    deployment_status = Column(String, nullable=False)
    namespace = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
