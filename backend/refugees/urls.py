from rest_framework.routers import DefaultRouter

from .views import RefugeeViewSet

router = DefaultRouter(trailing_slash=True)
router.register("", RefugeeViewSet, basename="refugee")

urlpatterns = router.urls
