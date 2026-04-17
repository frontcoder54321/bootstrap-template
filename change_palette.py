import json
import os
import re

def load_palettes():
    with open('palettes.json', 'r') as f:
        data = json.load(f)
    return data['palettes']

def display_palettes(palettes):
    print("Available Color Palettes:")
    for i, palette in enumerate(palettes, 1):
        print(f"{i}. {palette['name']}")

def get_user_choice(palettes):
    while True:
        try:
            choice = int(input("Enter the number of the palette you want to apply: "))
            if 1 <= choice <= len(palettes):
                return choice - 1
            else:
                print(f"Please enter a number between 1 and {len(palettes)}.")
        except ValueError:
            print("Invalid input. Please enter a number.")

def update_css(palette):
    css_file = 'css/style.css'
    with open(css_file, 'r') as f:
        content = f.read()

    # Update the :root variables
    content = re.sub(r'--bs-primary: #[0-9a-fA-F]{6};', f'--bs-primary: {palette["primary"]};', content)
    content = re.sub(r'--bs-secondary: #[0-9a-fA-F]{6};', f'--bs-secondary: {palette["secondary"]};', content)
    content = re.sub(r'--bs-success: #[0-9a-fA-F]{6};', f'--bs-success: {palette["success"]};', content)
    content = re.sub(r'--bs-info: #[0-9a-fA-F]{6};', f'--bs-info: {palette["info"]};', content)
    content = re.sub(r'--bs-warning: #[0-9a-fA-F]{6};', f'--bs-warning: {palette["warning"]};', content)
    content = re.sub(r'--bs-danger: #[0-9a-fA-F]{6};', f'--bs-danger: {palette["danger"]};', content)
    content = re.sub(r'--bs-light: #[0-9a-fA-F]{6};', f'--bs-light: {palette["light"]};', content)
    content = re.sub(r'--bs-dark: #[0-9a-fA-F]{6};', f'--bs-dark: {palette["dark"]};', content)

    # Update btn-primary background and border
    content = re.sub(r'background-color: #[0-9a-fA-F]{6} !important;', f'background-color: {palette["primary"]} !important;', content)
    content = re.sub(r'border-color: #[0-9a-fA-F]{6} !important;', f'border-color: {palette["primary"]} !important;', content)

    # Update btn-primary hover
    content = re.sub(r'background-color: #[0-9a-fA-F]{6} !important;', f'background-color: {palette["primary"]} !important;', content, count=1)
    content = re.sub(r'border-color: #[0-9a-fA-F]{6} !important;', f'border-color: {palette["primary"]} !important;', content, count=1)

    with open(css_file, 'w') as f:
        f.write(content)

    print(f"Palette '{palette['name']}' applied successfully!")

def main():
    palettes = load_palettes()
    display_palettes(palettes)
    choice = get_user_choice(palettes)
    selected_palette = palettes[choice]
    update_css(selected_palette)

if __name__ == "__main__":
    main()
