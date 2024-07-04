FROM docker.phonepe.com:5000/pp-jammy-nodejs-20

COPY --chmod=0755 proxy.conf /etc/apt/apt.conf.d/proxy.conf
RUN apt-get update && apt-get install build-essential nginx -y

WORKDIR /enigma-ui

# Copy build
COPY storybook-static/ ./

RUN chmod -R 0755 ./

COPY --chmod=0755 nginx-conf/nginx.conf /etc/nginx/sites-available/phonepe.conf

RUN rm /etc/nginx/sites-available/default && rm /etc/nginx/sites-enabled/default \
	&& ln -s /etc/nginx/sites-available/phonepe.conf /etc/nginx/sites-enabled/phonepe.conf

CMD nginx -g "daemon off;"
