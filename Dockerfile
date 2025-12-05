
FROM node:20-alpine AS builder  
WORKDIR /app

RUN apk add --no-cache python3 make g++ openssl

COPY package*.json ./
COPY prisma ./prisma 

RUN npm install

RUN npx prisma generate

COPY . .
RUN npm run build



FROM node:20-alpine AS runner 
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package*.json ./

EXPOSE 3000

CMD ["node", "dist/main.js"]