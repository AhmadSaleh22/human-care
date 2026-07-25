from django.contrib import admin

from .models import AssistanceRequest


@admin.register(AssistanceRequest)
class AssistanceRequestAdmin(admin.ModelAdmin):
    list_display = ("refugee", "item", "status", "created_at")
    list_filter = ("status",)
