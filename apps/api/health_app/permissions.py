"""Shared DRF permissions for user-owned personal records."""

from rest_framework.permissions import BasePermission


class IsOwner(BasePermission):
    """Allow access only to the owner of the personal record."""

    def has_object_permission(self, request, view, obj):
        owner_id = getattr(obj, "user_id", None)
        if owner_id is not None:
            return owner_id == request.user.id
        meal = getattr(obj, "meal", None)
        if meal is not None:
            return meal.user_id == request.user.id
        return False
