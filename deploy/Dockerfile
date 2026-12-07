# Static hosting of the Lyceum design system (CSS, fonts, icons, JS + showcase).
# Build context is the repository root:  docker build -f deploy/Dockerfile .
FROM nginx:1.27-alpine

RUN rm -f /etc/nginx/conf.d/default.conf
COPY deploy/nginx.conf /etc/nginx/conf.d/lyceum.conf

WORKDIR /usr/share/nginx/html
RUN rm -rf ./*

COPY css/      ./css/
COPY fonts/    ./fonts/
COPY icons/    ./icons/
COPY js/       ./js/
COPY docs/     ./docs/
COPY modules/  ./modules/
COPY examples/ ./examples/
COPY LICENSE README.md CHANGELOG.md ./

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1

EXPOSE 80
