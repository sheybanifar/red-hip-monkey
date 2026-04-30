from .models import IconPack, Style

def packstyle(request):
    iconpacks = IconPack.objects.all().order_by('pack_name')
    styles = Style.objects.all()

    return {
    'iconpacks': iconpacks,
    'styles': styles,
    }