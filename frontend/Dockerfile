FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Start Vite dev server on all interfaces
CMD ["npm", "run", "dev", "--", "--host"]
