from django.shortcuts import render

from pathlib import Path

from .models import IconPack, Style
from .utils import svg_path_finder, add_css_class

def home(request, pack=None, style=None):
    brands = set()
    classic = set()
    with open('brands.txt') as brand_file:
        for brand in brand_file:
            brands.add(brand.strip("\n"))
    with open('classic.txt') as classic_file:
        for line in classic_file:
            classic.add(line.strip("\n"))

    context = {
        'brand_icons': brands,
        'all_icon': classic,
    }
    return render(request, 'icons/all-icons.html', context)

def show_pack(request, pack, style):
    svg_dirname, css_packstyle = svg_path_finder(request.path)
    svg_dirname_path = Path('media/svgs') / svg_dirname
    if svg_dirname_path.exists():
        # svgs_iter_path = svg_dirname_path.iterdir()
        # for p in svgs_iter_path:
        #     css = f'fa {css_packstyle} fa-{p.stem}'
        css = add_css_class(svg_dirname_path, css_packstyle)
        context = {'css_class': css}
    else:
        # Raise an HTTP Error
        pass
    return render(request, 'icons/show-pack.html', context=context)