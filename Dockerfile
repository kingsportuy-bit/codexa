# Usar la imagen oficial de Node.js como base
FROM node:20-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json explícitamente
COPY package.json package-lock.json ./

# Verificar que los archivos se copiaron correctamente
RUN ls -la

# Instalar dependencias
RUN npm ci

# Copiar el resto del código fuente
COPY . .

# Construir la aplicación Next.js
RUN npm run build

# Exponer puerto 3000
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null || exit 1

# Iniciar la aplicación Next.js
CMD ["npm", "start"]
