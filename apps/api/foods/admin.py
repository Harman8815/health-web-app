"""Admin configuration for food catalog models."""

from django.contrib import admin

from foods.models import Food, FoodCategory, FoodNutrition


class FoodNutritionInline(admin.StackedInline):
    model = FoodNutrition
    extra = 0


@admin.register(FoodCategory)
class FoodCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "created_at")
    search_fields = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "brand",
        "category",
        "default_serving_size",
        "default_serving_unit",
        "is_active",
    )
    list_filter = ("category", "is_active")
    search_fields = ("name", "brand")
    inlines = [FoodNutritionInline]
