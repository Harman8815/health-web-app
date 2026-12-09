"""Views for authenticated user profile and nutrition goals management."""

from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from health_app.responses import success_response
from profiles.models import NutritionGoal, UserProfile
from profiles.serializers import NutritionGoalSerializer, UserProfileSerializer


class UserProfileView(APIView):
    """Retrieve or update the authenticated user's profile and BMI."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = UserProfile.objects.filter(user=request.user).first()
        if profile is None:
            return success_response(
                data={
                    "height_cm": None,
                    "weight_kg": None,
                    "age": None,
                    "biological_sex": None,
                    "activity_level": None,
                    "units": {"height": "cm", "weight": "kg"},
                    "bmi": None,
                    "updated_at": None,
                }
            )
        return success_response(data=UserProfileSerializer(profile).data)

    def put(self, request):
        return self._save(request, partial=False)

    def patch(self, request):
        return self._save(request, partial=True)

    def _save(self, request, partial: bool):
        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(
            instance=profile,
            data=request.data,
            partial=partial,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return success_response(
            data=serializer.data,
            message="Profile updated successfully.",
        )


class NutritionGoalView(APIView):
    """Retrieve or update the authenticated user's daily nutrition targets."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        goal = NutritionGoal.objects.filter(user=request.user).first()
        if goal is None:
            return success_response(
                data={
                    "daily_calories": None,
                    "protein_g": None,
                    "carbs_g": None,
                    "fat_g": None,
                    "units": {
                        "daily_calories": "kcal",
                        "protein_g": "g",
                        "carbs_g": "g",
                        "fat_g": "g",
                    },
                    "updated_at": None,
                }
            )
        return success_response(data=NutritionGoalSerializer(goal).data)

    def put(self, request):
        return self._save(request, partial=False)

    def patch(self, request):
        return self._save(request, partial=True)

    def _save(self, request, partial: bool):
        goal, _ = NutritionGoal.objects.get_or_create(user=request.user)
        serializer = NutritionGoalSerializer(
            instance=goal,
            data=request.data,
            partial=partial,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return success_response(
            data=serializer.data,
            message="Nutrition goals updated successfully.",
        )
