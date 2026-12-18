# Black Heart Arts

Official website and curated portfolios for **[Black Heart Arts](https://blackheartarts.com)** by **Shannon Steel**, featuring fine art photography and graphic design deployed via GitHub Actions to an Azure Linux Virtual Machine (**Callisto**).

## Site Structure

- **`index.html`**: Studio home page with architectural Swiss Helvetica layout, portfolio portals, and featured highlights.
- **`photography.html`**:
  - **01 Memento Mori** (5 works): *Deer Skull*, *Bird Skull*, *Wolf Skull*, *Wolf Skull II*, *Deer Skull II*.
  - **02 Southern Gothic** (11 monochrome works): *Nissa*, *Another Voice*, *Pottsboro*, *One Way*, *Ms. Peregrine*, *The Old Ice House*, *Tishomingo*, *Tarantula with Converse*, *A Brief Encounter*, *Magnolia*, *A Southern Covid Easter*.
- **`design.html`**: 6 curated graphic design works with category filters and static lightbox previews.
- **`404.html`**, **`favicon.svg`**, **`robots.txt`**, **`sitemap.xml`**: Error page, brand monogram favicon, and search metadata.

## Design & Protection

- **Avant-Garde Swiss Helvetica Aesthetic**: `'Helvetica Neue', Helvetica, 'Inter', Arial, sans-serif` with sharp `0px` geometry, hairline grids, outlined display words, and crimson index numerals.
- **Image & IP Protection**: Baked `© BLACK HEART ARTS` watermarks and corner signatures, `960 px` max web sizing, stripped EXIF metadata, transparent overlay shields, disabled right-click/drag/copy on media, static modest lightbox enlargements, and print suppression.

## Local Development

```bash
python -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Deployment

Pushes to `main` automatically verify and sync site files to Azure Callisto VM via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using GitHub Encrypted Secrets (`AZURE_VM_HOST`, `AZURE_VM_USERNAME`, `AZURE_DEPLOY_PATH`, `AZURE_SSH_KEY`).

## Contact

- **Email**: [contact@blackheartarts.com](mailto:contact@blackheartarts.com)
- **Instagram**: [@shannonsteel.art](https://www.instagram.com/shannonsteel.art/) &bull; [@theblackheartarts](https://www.instagram.com/theblackheartarts/)
- **Website**: [https://blackheartarts.com](https://blackheartarts.com)
