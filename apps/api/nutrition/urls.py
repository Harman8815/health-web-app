"""URL routes for dashboard nutrition summary endpoints."""

from django.urls import path

from nutrition.views import DailyNutritionSummaryView

urlpatterns = [
    path(
        "daily-summary/",
        DailyNutritionSummaryView.as_view(),
        name="dashboard-daily-summary",
    ),
]
