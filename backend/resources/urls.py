from rest_framework.routers import DefaultRouter

from .views import ResourceViewSet

router = DefaultRouter(trailing_slash=True)
router.register("", ResourceViewSet, basename="resource")

urlpatterns = router.urls
