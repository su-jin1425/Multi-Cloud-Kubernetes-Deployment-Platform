import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, UUID, Text
from app.db.base_class import Base

class InfrastructureJob(Base):
    __tablename__ = "infrastructure_jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    job_name = Column(String, nullable=False)
    execution_status = Column(String, nullable=False)
    execution_logs = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
