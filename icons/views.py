from django.shortcuts import render

from .models import IconPack, Style

def display_font(request, pack=None, style=None):
    context = {}
    if pack is None and style is None:
        brands = set()
        classic = set()
        with open('brands.txt') as brand_file:
            for brand in brand_file:
                brands.add(brand)
        with open('classic.txt') as classic_file:
            for line in classic_file:
                classic.add(line)
        context.update({
            'brand_icons': brands,
            'all_icon': classic
            })
    else:
        print(pack, style)
        print(request.path)

    iconpacks = IconPack.objects.all().order_by('pack_name')
    styles = Style.objects.all()
    context.update({
        'iconpacks': iconpacks,
        'styles': styles,
    })

    return render(request, 'icons/index.html', context)