from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsManager

from .models import Donation, Donor
from .serializers import DonationSerializer, DonorSerializer, ProcessDonationSerializer


class IsManagerOrCreateOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method == "POST" and getattr(view, "action", None) == "create":
            return True
        return bool(request.user and request.user.is_authenticated)


class DonationViewSet(viewsets.ModelViewSet):
    serializer_class = DonationSerializer
    permission_classes = [IsManagerOrCreateOnly]
    http_method_names = ["get", "post", "head", "options"]

    def get_queryset(self):
        user = self.request.user
        if not user.is_authenticated:
            return Donation.objects.none()
        if user.is_manager:
            return Donation.objects.all().order_by("-created_at")
        if user.is_donor:
            return Donation.objects.filter(donor__user=user).order_by("-created_at")
        return Donation.objects.none()

    def perform_create(self, serializer):
        donor = None
        user = self.request.user
        if user.is_authenticated and user.is_donor:
            donor = Donor.objects.filter(user=user).first()
        serializer.save(donor=donor)

    @action(detail=False, methods=["post"], url_path="process", permission_classes=[IsManager])
    def process(self, request):
        serializer = ProcessDonationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        donation = get_object_or_404(Donation, pk=serializer.validated_data["id"])
        donation.status = Donation.Status.PROCESSED
        donation.save()
        return Response(DonationSerializer(donation).data)


class DonorRegisterView(generics.CreateAPIView):
    serializer_class = DonorSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(user=user)
