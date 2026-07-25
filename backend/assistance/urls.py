from rest_framework.routers import DefaultRouter

from .views import AssistanceRequestViewSet

router = DefaultRouter(trailing_slash=True)
router.register("", AssistanceRequestViewSet, basename="request")

urlpatterns = router.urls
