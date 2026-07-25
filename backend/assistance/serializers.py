from rest_framework import serializers

from .models import AssistanceRequest


class AssistanceRequestSerializer(serializers.ModelSerializer):
    refugee_name = serializers.CharField(source="refugee.name", read_only=True)

    class Meta:
        model = AssistanceRequest
        fields = [
            "id",
            "refugee",
            "refugee_name",
            "item",
            "description",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["refugee", "created_at", "updated_at"]
