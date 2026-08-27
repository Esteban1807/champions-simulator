# React Native (Expo) normalmente se ejecuta en un dispositivo/emulador y no
# se "dockeriza" como tal. Para cumplir el requisito de despliegue en Docker,
# este Dockerfile expone la app en su versión Web (expo start --web).
FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
EXPOSE 19006
CMD ["npx", "expo", "start", "--web", "--port", "19006"]
