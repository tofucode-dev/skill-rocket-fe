FROM nginx:alpine
COPY nginx/nginx.conf.template /etc/nginx/templates/nginx.conf.template
WORKDIR /usr/share/nginx/html
COPY dist/apps/skill-rocket .
