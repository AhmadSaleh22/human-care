from django.contrib import admin

from .models import Allocation, Resource


@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = ("name", "quantity", "unit", "updated_at")


@admin.register(Allocation)
class AllocationAdmin(admin.ModelAdmin):
    list_display = ("resource", "camp", "quantity", "allocated_by", "created_at")
