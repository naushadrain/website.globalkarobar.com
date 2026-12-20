# Website deployment

Pull requests targeting `main` build the Next.js Docker image and request its homepage. Pushes to `main` and manual runs on `main` also publish the tested image and deploy it. Manual runs on other branches only build and test.

## GitHub Actions settings

In the website repository, open **Settings > Secrets and variables > Actions**. Configure these repository secrets before deploying.

| Secret | Value |
| --- | --- |
| `DOCKER_USERNAME` | Docker Hub user with access to the `karobar_website` repository |
| `DOCKER_PASSWORD` | Docker Hub access token with read and write permissions |
| `VPS_HOST` | Server hostname or IP address |
| `VPS_USER` | SSH user with Docker access |
| `VPS_SSH_KEY` | Private deployment key for that user |
| `VPS_KNOWN_HOSTS` | Verified OpenSSH known_hosts entry matching `VPS_HOST`, including the hostname, key type and public key |

The optional Actions variables `WEBSITE_PORT` and `WEBSITE_CONTAINER` default to `3000` and `karobar_website`. Reserve that name for this website. The workflow replaces the container with that name and uses the suffix `-previous` during the switch.

## VPS requirements

- Provide SSH on port 22, Bash, Docker, the `app-network` Docker network and curl with `--retry-all-errors` support.
- For a private image repository, sign the deployment user into Docker Hub on the VPS with a read-only token.
- Point the VPS reverse proxy to `127.0.0.1:3000` or the configured port. A proxy on `app-network` can use `karobar_website:3000` or the configured container name. Configure DNS and TLS separately.

The script pulls the new image before stopping the old container. Expect a brief interruption during replacement. If container creation, startup or the homepage check fails, the script attempts to restart the previous container and fails the run. First deployments have no previous container to restore.
