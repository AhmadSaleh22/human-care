from rest_framework import permissions, viewsets
from rest_framework.exceptions import PermissionDenied

from .models import AssistanceRequest
from .serializers import AssistanceRequestSerializer


class IsManagerOrRefugeeOwner(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        if request.user.is_manager:
            return True
        return obj.refugee.user_id == request.user.id


class AssistanceRequestViewSet(viewsets.ModelViewSet):
    serializer_class = AssistanceRequestSerializer
    permission_classes = [IsManagerOrRefugeeOwner]
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        user = self.request.user
        if user.is_manager:
            return AssistanceRequest.objects.select_related("refugee").order_by("-created_at")
        if user.is_refugee:
            return AssistanceRequest.objects.filter(refugee__user=user).order_by("-created_at")
        return AssistanceRequest.objects.none()

    def perform_create(self, serializer):
        user = self.request.user
        refugee_profile = getattr(user, "refugee_profile", None)
        if not user.is_refugee or refugee_profile is None:
            raise PermissionDenied("Only refugees with a linked profile can submit requests.")
        serializer.save(refugee=refugee_profile, status=AssistanceRequest.Status.PENDING)

    def perform_update(self, serializer):
        if not self.request.user.is_manager:
            allowed_fields = {"item", "description"}
            if set(serializer.validated_data.keys()) - allowed_fields:
                raise PermissionDenied("Only managers can change request status.")
        serializer.save()
