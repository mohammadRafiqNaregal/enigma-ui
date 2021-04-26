FROM docker.phonepe.com:5000/cs-base-ubuntu18:1.0.0

COPY proxy.conf /etc/apt/apt.conf.d/proxy.conf

RUN apt-get update && apt-get install curl nginx -y
ARG HTTP_PROXY="http://tinyproxy.phonepe.nm5:8888"

COPY storybook-static/ /var/www/pp-storybook/

RUN chmod -R 0755 /var/www/pp-storybook/

COPY nginx-conf/nginx.conf /etc/nginx/sites-available/phonepe.conf

RUN touch /var/log/nginx/access.log

RUN rm /etc/nginx/sites-available/default && rm /etc/nginx/sites-enabled/default \
    && ln -s /etc/nginx/sites-available/phonepe.conf /etc/nginx/sites-enabled/phonepe.conf

CMD nginx -g "daemon off;"