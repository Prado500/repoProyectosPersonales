# Usa la imagen oficial de Nginx Alpine (ligera)
FROM nginx:alpine

# Elimina la configuración por defecto de Nginx
RUN rm /etc/nginx/conf.d/default.conf

# Copia nuestra configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/

# Elimina los archivos por defecto del directorio HTML de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia todos los archivos de tu sitio web al directorio de Nginx
COPY . /usr/share/nginx/html

# Establece los permisos adecuados para los archivos
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# Expone el puerto 80
EXPOSE 80

# Inicia Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]