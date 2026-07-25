from rest_framework import serializers

from .models import Allocation, Resource


class ResourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resource
        fields = ["id", "name", "quantity", "unit", "updated_at"]
        read_only_fields = ["updated_at"]


class AllocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Allocation
        fields = ["id", "resource", "camp", "quantity", "allocated_by", "created_at"]
        read_only_fields = ["allocated_by", "created_at"]


class AllocateRequestSerializer(serializers.Serializer):
    resource_id = serializers.IntegerField()
    camp_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)
