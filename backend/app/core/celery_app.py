from celery import Celery
from app.core.config import settings

celery_app = Celery(
    "multicloud_k8s_worker",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_track_started=True,
    task_time_limit=3600,
)

# Example task to ensure worker starts
@celery_app.task(name="app.core.celery_app.ping")
def ping():
    return "pong"
