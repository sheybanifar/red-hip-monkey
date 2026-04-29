from django.shortcuts import render

from .models import IconPack, Style

def display_font(request, pack=None, style=None):
    iconpacks = IconPack.objects.all().order_by('pack_name')
    styles = Style.objects.all()
    context = {'iconpacks': iconpacks,
               'styles': styles}
    return render(request, 'icons/index.html', context)