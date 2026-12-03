from django.conf import settings


def ui(request):
    """Expose UI-level switches to every template."""
    return {'DEMO_MODE': settings.DEMO_MODE}
