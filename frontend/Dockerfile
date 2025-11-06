# =========================
# 1️⃣ مرحلة البناء (Build Stage)
# =========================
FROM node:18 AS build

WORKDIR /app

# انسخ ملفات إعداد المشروع
COPY package*.json ./

# ثبّت التبعيات
RUN npm install

# انسخ كل الملفات إلى داخل الحاوية
COPY . .

# ابني نسخة الإنتاج
RUN npm run build


# =========================
# 2️⃣ مرحلة التشغيل (Run Stage)
# =========================
FROM nginx:alpine

# انسخ ملفات البناء إلى مجلد Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# افتح المنفذ 80
EXPOSE 80

# شغّل Nginx
CMD ["nginx", "-g", "daemon off;"]
