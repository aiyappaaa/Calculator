# Start from a small, ready-made Nginx web server image
FROM nginx:alpine

# Copy our three files into the folder where Nginx serves websites
COPY index.html style.css script.js /usr/share/nginx/html/