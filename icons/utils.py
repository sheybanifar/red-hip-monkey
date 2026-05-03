def svg_path_finder(urlpath: str):
    svg_dirname = urlpath.strip('/').replace('/', '-')
    if 'brand' in svg_dirname:
        css = 'fa' + '-' + 'brands'
    elif svg_dirname.split('-')[0] is 'classic':
        css = 'fa' + svg_dirname.split('-')[-1]
    elif 