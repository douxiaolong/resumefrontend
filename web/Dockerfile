# 本机/CI 先 npm run build，再把 dist 上传到服务器
# 服务器上：docker build -t resumefrontend .
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist/ /usr/share/nginx/html/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
docker run -d \
  --name resume-web \
  -p 80:80 \
  --restart unless-stopped \
  dist:latest