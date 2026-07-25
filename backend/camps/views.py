from rest_framework import viewsets

from accounts.permissions import IsManagerOrReadOnly

from .models import Camp
from .serializers import CampSerializer


class CampViewSet(viewsets.ModelViewSet):
    queryset = Camp.objects.prefetch_related("needs").all()
    serializer_class = CampSerializer
    permission_classes = [IsManagerOrReadOnly]
