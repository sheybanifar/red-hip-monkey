from django.shortcuts import render

from .models import IconPack, Style

def home(request, pack=None, style=None):
    brands = set()
    classic = set()
    with open('brands.txt') as brand_file:
        for brand in brand_file:
            brands.add(brand)
    with open('classic.txt') as classic_file:
        for line in classic_file:
            classic.add(line)

    context = {
        'brand_icons': brands,
        'all_icon': classic,
    }
    return render(request, 'icons/all-icons.html', context)

def show_pack(request, pack, style):
    return render(request, 'icons/show-pack.html')