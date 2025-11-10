FROM docker.phonepe.com/pp-alpine-nginx
COPY apps/enigma-ui/nginx-conf/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
