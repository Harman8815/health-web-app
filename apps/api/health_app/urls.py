"""health_app URL configuration."""

from django.urls import path
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny

from health_app.responses import success_response


@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    """Return service liveness status."""
    return success_response(data={"status": "ok"})


urlpatterns = [
    path("health/", health, name="api-health"),
]
