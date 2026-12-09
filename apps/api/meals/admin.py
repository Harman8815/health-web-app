"""Admin configuration for meal tracking models."""

from django.contrib import admin

from meals.models import Meal, MealItem


class MealItemInline(admin.TabularInline):
    model = MealItem
    extra = 0


@admin.register(Meal)
class MealAdmin(admin.ModelAdmin):
    list_display = ("user", "meal_date", "meal_type", "recorded_time", "created_at")
    list_filter = ("meal_type", "meal_date")
    search_fields = ("user__email", "user__username", "notes")
    inlines = [MealItemInline]
