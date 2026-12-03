"""Small presentation helpers shared by every template (pagination links)."""
from django import template

register = template.Library()


@register.simple_tag(takes_context=True)
def page_url(context, number):
    """Return '?…&page=N' keeping every active search/filter parameter."""
    params = context['request'].GET.copy()
    params['page'] = number
    return '?' + params.urlencode()
