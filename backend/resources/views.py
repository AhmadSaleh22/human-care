from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsManager
from camps.models import Camp

from .models import Allocation, Resource
from .serializers import AllocateRequestSerializer, AllocationSerializer, ResourceSerializer


class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all().order_by("name")
    serializer_class = ResourceSerializer
    permission_classes = [IsManager]

    @action(detail=False, methods=["post"], url_path="allocate")
    def allocate(self, request):
        serializer = AllocateRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        resource = get_object_or_404(Resource, pk=data["resource_id"])
        camp = get_object_or_404(Camp, pk=data["camp_id"])
        quantity = data["quantity"]

        if resource.quantity < quantity:
            return Response(
                {"message": "Not enough resource quantity available"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        with transaction.atomic():
            resource.quantity -= quantity
            resource.save()
            allocation = Allocation.objects.create(
                resource=resource, camp=camp, quantity=quantity, allocated_by=request.user
            )

        return Response(AllocationSerializer(allocation).data, status=status.HTTP_201_CREATED)
