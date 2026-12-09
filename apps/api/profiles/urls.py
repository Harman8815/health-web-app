"""URL routing for profile and nutrition goal endpoints."""

from django.urls import path

from profiles.views import NutritionGoalView, UserProfileView

urlpatterns = [
    path("profile/", UserProfileView.as_view(), name="user-profile"),
    path("goals/", NutritionGoalView.as_view(), name="nutrition-goals"),
]
