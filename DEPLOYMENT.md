# Hướng Dẫn Deploy Dự Án Cara Clone

## 📋 Tổng Quan

**Tech Stack:**
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **Database**: MySQL
- **ORM**: Drizzle ORM
- **Authentication**: Firebase + Passport.js

**Yêu Cầu:**
- Node.js >= 18.x
- MySQL >= 8.0
- npm
- Git

---

## 🚀 Phương Pháp Deploy

### 1️⃣ Deploy trên VPS (Ubuntu/Debian)

#### Bước 1: Chuẩn Bị Server

```bash
# Cập nhật hệ thống
sudo apt update && sudo apt upgrade -y

# Cài đặt Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Cài đặt MySQL
sudo apt install -y mysql-server
sudo mysql_secure_installation

# Cài đặt Nginx
sudo apt install -y nginx

# Cài đặt PM2
sudo npm install -g pm2
```

#### Bước 2: Cấu Hình MySQL

```bash
sudo mysql -u root -p

CREATE DATABASE cara_clone;
CREATE USER 'cara_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON cara_clone.* TO 'cara_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Bước 3: Clone Project

```bash
git clone https://github.com/your-username/cara-clone.git
cd cara-clone
npm install
```

#### Bước 4: Cấu Hình .env

```bash
cp .env.example .env
nano .env
```

**File .env:**

```env
# 🗄️ DATABASE (BẮT BUỘC)
DATABASE_URL=mysql://cara_user:your_password@localhost:3306/cara_clone

# 🔐 SESSION (BẮT BUỘC - Tạo random: openssl rand -base64 32)
SESSION_SECRET=your-random-secret-key-here

# 🔥 FIREBASE (BẮT BUỘC - Lấy từ Firebase Console)
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123

# ⚙️ SERVER
PORT=5000
NODE_ENV=production
```

#### Bước 5: Khởi Tạo Database

```bash
# Push schema
npm run db:push

# Tạo admin
npm run create-admin
```

#### Bước 6: Build & Deploy

```bash
# Build
npm run build

# Start với PM2
pm2 start npm --name "cara-clone" -- start
pm2 save
pm2 startup
```


#### Bước 7: Cấu Hình Nginx

```bash
sudo nano /etc/nginx/sites-available/cara-clone
```

**Nội dung:**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    client_max_body_size 50M;
}
```

**Enable site:**

```bash
sudo ln -s /etc/nginx/sites-available/cara-clone /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Bước 8: Setup SSL (HTTPS)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### 2️⃣ Deploy trên Railway (Miễn Phí)

#### Bước 1: Tạo Account

1. Truy cập [railway.app](https://railway.app)
2. Đăng ký bằng GitHub

#### Bước 2: Deploy Project

1. Click **New Project**
2. Chọn **Deploy from GitHub repo**
3. Chọn repository
4. Railway tự động deploy

#### Bước 3: Thêm MySQL Database

1. Click **New** → **Database** → **Add MySQL**
2. Railway tự động set `DATABASE_URL`

#### Bước 4: Environment Variables

Vào **Settings** → **Variables**:

```
SESSION_SECRET=your-random-secret
NODE_ENV=production
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

#### Bước 5: Khởi Tạo Database

```bash
railway run npm run db:push
railway run npm run create-admin
```

---

### 3️⃣ Deploy trên Render (Miễn Phí)

#### Bước 1: Tạo Web Service

1. [render.com](https://render.com) → Connect GitHub
2. **New** → **Web Service**
3. Chọn repository

#### Bước 2: Cấu Hình

- **Name**: cara-clone
- **Environment**: Node
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

#### Bước 3: Thêm MySQL

1. **New** → **MySQL** (hoặc dùng external MySQL)
2. Copy connection string

#### Bước 4: Environment Variables

```
DATABASE_URL=mysql://...
SESSION_SECRET=your-secret
NODE_ENV=production
VITE_FIREBASE_API_KEY=...
```

---

### 4️⃣ Deploy Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**

```bash
npm i -g vercel
vercel
```

**Backend (Railway/Render):**

Deploy backend riêng và update API URL trong frontend.

---

## 📊 Quản Lý & Bảo Trì

### Xem Logs

**PM2:**
```bash
pm2 logs cara-clone
pm2 monit
```

**Railway/Render:**
Xem trên dashboard

### Update Code

```bash
git pull origin main
npm install
npm run build
pm2 restart cara-clone
```

### Backup Database

```bash
# Backup
mysqldump -u cara_user -p cara_clone > backup_$(date +%Y%m%d).sql

# Restore
mysql -u cara_user -p cara_clone < backup_20260121.sql
```

---

## ✅ Checklist Deploy

- [ ] `NODE_ENV=production`
- [ ] `SESSION_SECRET` đã đổi thành random string
- [ ] Database connect thành công
- [ ] `npm run db:push` đã chạy
- [ ] Admin user đã tạo
- [ ] Firebase credentials đã cấu hình
- [ ] SSL/HTTPS đã setup
- [ ] Test upload files
- [ ] Backup database tự động

---

## 🐛 Troubleshooting

### Database Connection Error

```bash
# Kiểm tra MySQL
sudo systemctl status mysql
mysql -u cara_user -p
```

### Port đã sử dụng

```bash
sudo lsof -i :5000
sudo kill -9 <PID>
```

### PM2 không restart

```bash
pm2 delete cara-clone
pm2 start npm --name "cara-clone" -- start
pm2 save
```

### Build Error

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 🔒 Bảo Mật

- ✅ HTTPS only trong production
- ✅ Không commit `.env` vào Git
- ✅ Random `SESSION_SECRET`
- ✅ Firewall (port 80, 443, 22)
- ✅ Regular updates
- ✅ Backup định kỳ

---

## 📚 Tài Nguyên

- [PM2 Docs](https://pm2.keymetrics.io/)
- [Nginx Config](https://nginx.org/en/docs/)
- [Railway Docs](https://docs.railway.app/)
- [Render Docs](https://render.com/docs)

---

**Chúc deploy thành công! 🚀**
