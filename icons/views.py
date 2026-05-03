from django.shortcuts import render

from pathlib import Path

from .models import IconPack, Style
from .utils import svg_path_finder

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
    svg_dirname, i_tag = svg_path_finder(request.path)
    svg_dirname_path = Path('media/svgs') / svg_dirname
    if svg_dirname_path.exists():
        print(i_tag)
    return render(request, 'icons/show-pack.html')