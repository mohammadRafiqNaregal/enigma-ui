FROM docker.phonepe.com:5000/pp-jammy-nodejs-20 AS build-deps

WORKDIR /enigma-ui-storybook

COPY . ./

RUN pnpm i --frozen-lockfile

WORKDIR /enigma-ui-storybook/apps/enigma-ui

ARG FEATURE_ENV
ARG CI_COMMIT_SHORT_SHA
ARG CI_COMMIT_BRANCH
ARG BUILD_EPOCH_MS

ENV STORYBOOK_FEATURE_ENV=${FEATURE_ENV}
ENV STORYBOOK_CI_COMMIT_SHORT_SHA=${CI_COMMIT_SHORT_SHA}
ENV STORYBOOK_BUILD_EPOCH_MS=${BUILD_EPOCH_MS}
ENV STORYBOOK_CI_COMMIT_BRANCH=${CI_COMMIT_BRANCH}

RUN pnpm build-storybook 


FROM docker.phonepe.com/pp-alpine-nginx
COPY --from=build-deps /enigma-ui-storybook/apps/enigma-ui/storybook-static /usr/share/nginx/html
COPY --from=build-deps /enigma-ui-storybook/apps/enigma-ui/nginx-conf/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
