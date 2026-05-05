def svg_path_finder(urlpath: str):
    svg_dirname = urlpath.strip('/').replace('/', '-')
    # print(svg_dirname)
    if 'brand' in svg_dirname:
        css = 'fa-' + 'brands'
    elif svg_dirname.split('-')[0] == 'classic':
        css = 'fa-' + svg_dirname.split('-')[-1]
    else:
        splitted = svg_dirname.split('-')
        if len(splitted) == 3:
            part1 = svg_dirname.split('-')[:2]
            css_part1 = 'fa-' + '-'.join(part1)
            part2 = svg_dirname.split('-')[-1]
            css_part2 = ' fa-' + part2
            css = css_part1 + css_part2
        else:
            packname, style = splitted[0], splitted[1]
            css = f'fa-{packname} fa-{style}'

    return (svg_dirname, css)

def add_css_class(path, css_class_packstyle):
    iter_path = path.iterdir()
    for p in iter_path:
        css_class = f'fa {css_class_packstyle} fa-{p.stem}'
        # i_tag = f'<i class="{css_class}"></i>'
        yield css_class
