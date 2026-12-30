FROM node:24-alpine
RUN apk add --no-cache git openssh-client
WORKDIR /app
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]