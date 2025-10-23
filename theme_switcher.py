#!/usr/bin/env python3
"""
Simple Python script to switch CSS themes in HTML files.
Usage: python theme_switcher.py <theme>
Themes: default, dark, minimal, colorful, card, typographic
"""

import sys
import os
import re
import time

# Get the directory of the script
script_dir = os.path.dirname(os.path.abspath(__file__))

# List of HTML files to update, relative to script directory
html_files = ['index.html', 'pages/about.html', 'pages/contact.html', 'pages/blog.html', 'pages/faq.html']

# Available themes
themes = ['default', 'dark', 'minimal', 'colorful', 'card', 'typographic']

def switch_theme(theme):
    if theme not in themes:
        print(f"Error: Theme '{theme}' not available. Choose from: {', '.join(themes)}")
        return

    # Pattern to match the stylesheet link (handles both css/ and ../css/, and optional query params)
    pattern = r'href="[^"]*css/style[^"]*\.css(?:\?[^"]*)?"'

    for html_file in html_files:
        full_path = os.path.join(script_dir, html_file)
        if os.path.exists(full_path):
            # Determine the CSS href based on file location
            if html_file.startswith('pages/'):
                prefix = '../'
            else:
                prefix = ''
            version = str(int(time.time()))
            if theme == 'default':
                css_href = f'{prefix}css/style.css?v={version}'
            else:
                css_href = f'{prefix}css/style-{theme}.css?v={version}'

            with open(full_path, 'r', encoding='utf-8') as f:
                content = f.read()

            # Replace the href
            new_content = re.sub(pattern, f'href="{css_href}"', content)

            with open(full_path, 'w', encoding='utf-8') as f:
                f.write(new_content)

            print(f"Updated {html_file} to use {theme} theme.")
        else:
            print(f"Warning: {html_file} not found at {full_path}.")

if __name__ == '__main__':
    if len(sys.argv) != 2:
        print("Usage: python theme_switcher.py <theme>")
        print(f"Available themes: {', '.join(themes)}")
        sys.exit(1)

    theme = sys.argv[1].lower()
    switch_theme(theme)
