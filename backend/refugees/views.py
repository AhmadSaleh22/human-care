from django.db.models import Q
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsManager

from .models import Refugee
from .serializers import RefugeeSerializer


class IsManagerOrOwnProfile(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        if request.user.is_manager:
            return True
        if request.method == "DELETE":
            return False
        return obj.user_id == request.user.id


class RefugeeViewSet(viewsets.ModelViewSet):
    serializer_class = RefugeeSerializer
    permission_classes = [IsManagerOrOwnProfile]

    def get_queryset(self):
        user = self.request.user
        if user.is_manager:
            return Refugee.objects.all().order_by("name")
        if user.is_refugee:
            return Refugee.objects.filter(user=user)
        return Refugee.objects.none()

    @action(detail=False, methods=["get"], url_path="search")
    def search(self, request):
        query = request.query_params.get("q", "")
        queryset = self.get_queryset()
        if query:
            queryset = queryset.filter(Q(name__icontains=query) | Q(camp_location__icontains=query))
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["post"], url_path="register", permission_classes=[IsManager])
    def register(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
