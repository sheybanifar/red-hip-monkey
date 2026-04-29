from django.shortcuts import render

from .models import IconPack, Style

def display_font(request):
    iconpacks = IconPack.objects.all()
    styles = Style.objects.all()
    context = {'iconpacks': iconpacks,
               'styles': styles}
    return render(request, 'icons/index.html', context)