import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, UUID
from app.db.base_class import Base

class GitOpsSync(Base):
    __tablename__ = "gitops_syncs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    repository_url = Column(String, nullable=False)
    sync_status = Column(String, nullable=False)
    last_synced_at = Column(DateTime, default=datetime.utcnow, nullable=False)
