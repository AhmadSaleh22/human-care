from rest_framework import serializers

from .models import Camp, CampNeed


class CampNeedSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampNeed
        fields = ["id", "item", "qty"]


class CampSerializer(serializers.ModelSerializer):
    needs = CampNeedSerializer(many=True, required=False)

    class Meta:
        model = Camp
        fields = ["id", "name", "location", "description", "image", "needs"]

    def create(self, validated_data):
        needs_data = validated_data.pop("needs", [])
        camp = Camp.objects.create(**validated_data)
        for need in needs_data:
            CampNeed.objects.create(camp=camp, **need)
        return camp

    def update(self, instance, validated_data):
        needs_data = validated_data.pop("needs", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if needs_data is not None:
            instance.needs.all().delete()
            for need in needs_data:
                CampNeed.objects.create(camp=instance, **need)
        return instance
