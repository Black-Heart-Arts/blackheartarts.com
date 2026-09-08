# Black Heart Arts — Official Website & Art Gallery

<p align="center">
  <a href="https://github.com/Black-Heart-Arts/blackheartarts.com/actions"><img src="https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-brightgreen?logo=github-actions&logoColor=white" alt="CI/CD"></a>
  <a href="https://blackheartarts.com"><img src="https://img.shields.io/badge/Live%20Site-BlackHeartArts.com-e63946?logo=google-chrome&logoColor=white" alt="Live Site"></a>
  <a href="https://azure.microsoft.com/"><img src="https://img.shields.io/badge/Hosted%20On-Azure%20Callisto%20VM-0078D4?logo=microsoft-azure&logoColor=white" alt="Azure"></a>
  <a href="https://nginx.org/"><img src="https://img.shields.io/badge/Web%20Server-Nginx%201.27-009639?logo=nginx&logoColor=white" alt="Nginx"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/SSL-Let's%20Encrypt-003A70?logo=letsencrypt&logoColor=white" alt="SSL"></a>
</p>

Official website and digital art showcase for **[Black Heart Arts](https://blackheartarts.com)**, deployed with automated CI/CD via GitHub Actions to an Azure Linux Virtual Machine (**Callisto**).

---

## Features

- **Obsidian & Crimson Dark Aesthetic**: Custom design tokens with ambient card glow effects.
- **Interactive Lightbox Viewer**: Full-screen modal overlay for art inspection.
- **Automated CI/CD Pipeline**: Instant deployments to Azure VM Callisto on push to `main`.
- **Hardened Security Controls**: Complete obfuscation of server IPs, deploy keys, and credentials via GitHub Encrypted Secrets.
- **SSL / TLS**: Automated renewal with Let's Encrypt and HTTP-to-HTTPS redirect.

---

## Repository Structure

```text
blackheartarts.com/
├── .github/
│   └── workflows/
│       └── deploy.yml        # Automated CI/CD deployment to Callisto
├── css/
│   ├── brand.css             # Design tokens (colors, typography, shadows)
│   └── main.css              # Master styling and layout
├── js/
│   └── main.js               # Lightbox modal and interactive scripts
├── images/                   # High-resolution gallery assets
├── index.html                # Gallery home page
└── README.md
```

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/Black-Heart-Arts/blackheartarts.com.git
cd blackheartarts.com

# Serve locally
python -m http.server 8080
```

Open [`http://localhost:8080`](http://localhost:8080) in your browser.

---

## Security & Secrets Management

The deployment pipeline is executed using isolated GitHub Encrypted Secrets:
- **`AZURE_VM_HOST`**: Production server IP (masked in CI logs).
- **`AZURE_VM_USERNAME`**: Deployment user account (`callisto`).
- **`AZURE_DEPLOY_PATH`**: Production web root (`/var/www/blackheartarts.com/public_html/`).
- **`AZURE_SSH_KEY`**: Dedicated, restricted Ed25519 deploy key registered on Callisto.

---

## Contact

**Black Heart Arts**  
Email: [contact@blackheartarts.com](mailto:contact@blackheartarts.com)  
Website: [https://blackheartarts.com](https://blackheartarts.com)