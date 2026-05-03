def svg_path_finder(urlpath: str):
    svg_dirname = urlpath.strip('/').replace('/', '-')
    print(svg_dirname)
    if 'brand' in svg_dirname:
        css = 'fa-' + 'brands'
    elif svg_dirname.split('-')[0] is 'classic':
        css = 'fa' + svg_dirname.split('-')[-1]
    else:
        part1 = svg_dirname.split('-')[:2]
        css_part1 = 'fa-' + '-'.join(part1)
        part2 = svg_dirname.split('-')[-1]
        css_part2 = ' fa-' + part2
        css = css_part1 + css_part2
    return (svg_dirname, f'<i class="fa {css}"></i>')
        