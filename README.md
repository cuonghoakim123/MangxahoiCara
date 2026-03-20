# Cara Clone - Nền Tảng Mạng Xã Hội Cho Nghệ Sĩ

Một nền tảng mạng xã hội hiện đại được xây dựng bằng **React**, **Express.js**, và **MySQL** để nghệ sĩ chia sẻ tác phẩm của họ.

## 📚 Mục Lục

- [Giới Thiệu](#giới-thiệu)
- [Công Nghệ Sử Dụng](#công-nghệ-sử-dụng)
- [Cấu Trúc Dự Án](#cấu-trúc-dự-án)
- [Cài Đặt](#cài-đặt)
- [Chạy Ứng Dụng](#chạy-ứng-dụng)
- [Tài Liệu API](#tài-liệu-api)
- [Deployment](#deployment)

---

## Giới Thiệu

---

## Giới Thiệu

### Tính Năng Chính

- 🎨 **Chia Sẻ Tác Phẩm**: Upload và chia sẻ hình ảnh, video
- 👤 **Hồ Sơ Người Dùng**: Xem profile với tất cả tác phẩm
- ❤️ **Tương Tác Xã Hội**: Like, comment, lưu bài đăng
- 👥 **Hệ Thống Follow**: Theo dõi nghệ sĩ và xây dựng mạng lưới
- 📊 **Quản Trị Admin**: Quản lý người dùng, tác phẩm, nội dung
- 🔐 **Xác Thực An Toàn**: Đăng nhập với username/password + Firebase
- 📱 **Responsive Design**: Hoạt động trên desktop và mobile
- 🎬 **Hỗ Trợ Video**: Upload video với thumbnail tự động
- 📅 **Lên Lịch Đăng**: Hẹn giờ đăng bài hoặc lưu nháp

---

## Công Nghệ Sử Dụng

### Frontend (Client-Side)

| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|-----------|----------|
| **React** | 18.3.1 | UI Framework |
| **TypeScript** | 5.6.3 | Ngôn ngữ lập trình |
| **Vite** | 7.3.0 | Build tool & Dev server |
| **Tailwind CSS** | 3.4.17 | CSS Framework |
| **Wouter** | 3.3.5 | Router (lightweight) |
| **TanStack Query** | 5.60.5 | Data fetching & caching |
| **Radix UI** | Latest | Component primitives |
| **Framer Motion** | 11.13.1 | Animations |
| **React Hook Form** | 7.55.0 | Form management |
| **Zod** | 3.24.2 | Schema validation |

### Backend (Server-Side)

| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|-----------|----------|
| **Express.js** | 5.0.1 | Web framework |
| **TypeScript** | 5.6.3 | Ngôn ngữ lập trình |
| **Drizzle ORM** | 0.39.3 | Database ORM |
| **MySQL2** | 3.16.1 | MySQL driver |
| **PostgreSQL** | 8.16.3 | PostgreSQL driver (optional) |
| **Passport.js** | 0.7.0 | Authentication middleware |
| **Bcrypt.js** | 3.0.3 | Password hashing |
| **Express Session** | 1.18.2 | Session management |
| **Firebase** | 12.8.0 | Authentication & Storage |
| **Zod** | 3.24.2 | Validation |

### Database

- **MySQL** hoặc **PostgreSQL**
- **Drizzle ORM** để quản lý schema và migrations

### Build Tools

- **tsx** - TypeScript executor
- **esbuild** - Fast bundler
- **Vite** - Frontend tooling

---

## Cấu Trúc Dự Án

### 📁 Tổng Quan Cấu Trúc

```
Cara-Clone/
│
├── 📂 client/                    # ⚛️ FRONTEND - Ứng dụng React
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── ui/              # Radix UI components
│   │   │   ├── header.tsx       # Header navigation
│   │   │   ├── artwork-card.tsx # Card hiển thị artwork
│   │   │   ├── masonry-grid.tsx # Grid layout
│   │   │   └── ...
│   │   ├── pages/               # Page components (routes)
│   │   │   ├── landing.tsx      # Trang chủ
│   │   │   ├── explore.tsx      # Khám phá tác phẩm
│   │   │   ├── profile.tsx      # Trang profile
│   │   │   ├── login.tsx        # Trang đăng nhập
│   │   │   ├── signup.tsx       # Trang đăng ký
│   │   │   ├── saved.tsx        # Tác phẩm đã lưu
│   │   │   ├── admin/           # Admin dashboard pages
│   │   │   │   ├── dashboard.tsx
│   │   │   │   ├── users.tsx
│   │   │   │   └── artworks.tsx
│   │   │   └── ...
│   │   ├── hooks/               # Custom React hooks
│   │   │   ├── use-mobile.tsx   # Detect mobile
│   │   │   ├── use-toast.ts     # Toast notifications
│   │   │   └── use-admin-data.ts # Admin data hooks
│   │   ├── lib/                 # Utilities & contexts
│   │   │   ├── firebase.ts      # Firebase configuration
│   │   │   ├── queryClient.ts   # TanStack Query setup
│   │   │   ├── auth-context.tsx # Auth context (Firebase)
│   │   │   ├── local-auth-context.tsx # Local auth
│   │   │   ├── theme-provider.tsx # Dark/light theme
│   │   │   └── utils.ts         # Helper functions
│   │   ├── App.tsx              # Root component
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Global styles
│   └── index.html               # HTML template
│
├── 📂 server/                    # 🖥️ BACKEND - Express.js Server
│   ├── api/                     # API route handlers
│   │   ├── admin.ts             # Admin endpoints
│   │   ├── artworks.ts          # Artwork CRUD & interactions
│   │   └── users.ts             # User profile & follow
│   ├── auth.ts                  # Authentication logic
│   ├── db.ts                    # 🗄️ Database connection
│   ├── storage.ts               # File upload handling
│   ├── routes.ts                # API route definitions
│   ├── static.ts                # Static file serving
│   ├── vite.ts                  # Vite dev server integration
│   ├── index.ts                 # 🚀 Server entry point
│   │
│   └── Scripts (Database Management):
│       ├── create-admin.ts      # Tạo admin user
│       ├── reset-admin.ts       # Reset admin password
│       ├── seed-data.ts         # Seed dữ liệu mẫu
│       ├── create-comments-tables.ts
│       ├── create-saved-posts-table.ts
│       ├── create-follows-table.ts
│       ├── add-thumbnail-column.ts
│       └── update-artworks-table.ts
│
├── 📂 shared/                    # 🔗 CODE DÙNG CHUNG
│   └── schema.ts                # 🗄️ Database schema (Drizzle ORM)
│
├── 📂 script/                    # Build scripts
│   └── build.ts                 # Production build script
│
├── 📂 examples/                  # Code examples
├── 📂 monitoring/                # Monitoring configs
├── 📂 nginx/                     # Nginx configuration
│
├── 📄 .env.example              # Environment variables template
├── 📄 package.json              # Dependencies & scripts
├── 📄 tsconfig.json             # TypeScript configuration
├── 📄 vite.config.ts            # Vite configuration
├── 📄 tailwind.config.ts        # Tailwind CSS config
├── 📄 drizzle.config.ts         # 🗄️ Drizzle ORM config
├── 📄 DEPLOYMENT.md             # Hướng dẫn deploy
└── 📄 README.md                 # File này
```

---

## 🗄️ Chi Tiết Database Schema

### File Định Nghĩa Schema

**📁 Vị trí**: `shared/schema.ts`

Đây là file **quan trọng nhất** định nghĩa cấu trúc database sử dụng Drizzle ORM.

### Các Bảng Trong Database

#### 1. **users** - Người dùng cơ bản
```typescript
{
  id: string (UUID)           // Primary key
  username: string            // Unique
  password: string            // Hashed with bcrypt
}
```
**Mục đích**: Lưu thông tin đăng nhập local

---

#### 2. **admin_users** - Admin với Firebase
```typescript
{
  id: string (UUID)           // Primary key
  firebaseUid: string         // Unique, Firebase UID
  email: string               
  displayName: string         
  photoUrl: string            
  role: string                // "admin", "artist", "user"
  status: string              // "active", "inactive"
  createdAt: timestamp        
  updatedAt: timestamp        
}
```
**Mục đích**: Quản trị viên sử dụng Firebase auth

---

#### 3. **artworks** - Tác phẩm nghệ thuật
```typescript
{
  id: string (UUID)           // Primary key
  title: string               
  artist: string              
  description: text           
  imageUrl: text              // URL hình ảnh/video
  thumbnailUrl: text          // Thumbnail cho video
  mediaType: string           // "image" hoặc "video"
  likes: int                  // Số lượt like
  views: int                  // Số lượt xem
  status: string              // "published", "draft", "scheduled", "archived"
  scheduledAt: timestamp      // Thời gian lên lịch đăng
  userId: string              // Foreign key -> admin_users
  createdAt: timestamp        
  updatedAt: timestamp        
}
```
**Mục đích**: Lưu trữ tác phẩm nghệ thuật

---

#### 4. **comments** - Bình luận
```typescript
{
  id: string (UUID)           
  artworkId: string           // Foreign key -> artworks
  userId: string              // Foreign key -> admin_users
  content: text               
  createdAt: timestamp        
  updatedAt: timestamp        
}
```
**Mục đích**: Bình luận trên tác phẩm

---

#### 5. **saved_posts** - Bài đăng đã lưu
```typescript
{
  id: string (UUID)           
  userId: string              // Foreign key -> admin_users
  artworkId: string           // Foreign key -> artworks
  createdAt: timestamp        
}
```
**Mục đích**: Lưu tác phẩm yêu thích (bookmark)

---

#### 6. **follows** - Quan hệ theo dõi
```typescript
{
  id: string (UUID)           
  followerId: string          // User đang follow
  followingId: string         // User được follow
  createdAt: timestamp        
}
```
**Mục đích**: Quản lý quan hệ theo dõi giữa users

---

### Kết Nối Database

**📁 File**: `server/db.ts`

```typescript
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const connection = await mysql.createConnection(
  process.env.DATABASE_URL
);

export const db = drizzle(connection);
```

**Cấu hình**: File `.env`
```env
DATABASE_URL=mysql://user:password@localhost:3306/cara_clone
```

---

## 🎯 Luồng Hoạt Động Frontend ↔️ Backend ↔️ Database

### Example: User Likes một Artwork

```
[FRONTEND]                [BACKEND]                [DATABASE]
client/src/               server/                  MySQL
   │                         │                        │
   │  1. Click Like          │                        │
   │─────────────────────────>│                        │
   │  POST /api/artworks/     │  2. Validate user      │
   │       123/like           │     & artwork          │
   │                          │                        │
   │                          │  3. UPDATE artworks    │
   │                          │     SET likes = +1     │
   │                          │────────────────────────>│
   │                          │                        │
   │                          │  4. Return success     │
   │                          │<────────────────────────│
   │  5. Update UI            │                        │
   │<─────────────────────────│                        │
   │  (TanStack Query         │                        │
   │   auto refetch)          │                        │
```

---

## Cài Đặt

---

## Cài Đặt

### Yêu Cầu Hệ Thống

- **Node.js** >= 18.x
- **MySQL** >= 8.0 hoặc **PostgreSQL** >= 14
- **npm** hoặc **yarn**
- **XAMPP** (khuyên dùng cho local development)
- **Firebase Account** (cho authentication và storage)

### Bước 1: Clone Repository

```bash
git clone https://github.com/your-username/cara-clone.git
cd cara-clone
```

### Bước 2: Cài Đặt Dependencies

```bash
npm install
```

### Bước 3: Setup Database

#### Với XAMPP (Windows)

1. Mở XAMPP Control Panel
2. Start **Apache** và **MySQL**
3. Mở phpMyAdmin: `http://localhost/phpmyadmin`
4. Tạo database mới tên `cara_clone`

#### Với MySQL Command Line

```bash
mysql -u root -p
CREATE DATABASE cara_clone;
EXIT;
```

### Bước 4: Cấu Hình Environment Variables

1. Copy file `.env.example` thành `.env`:

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

2. Mở file `.env` và cấu hình:

```env
# 🗄️ DATABASE - BẮT BUỘC
DATABASE_URL=mysql://root:@localhost:3306/cara_clone
# Hoặc với password:
# DATABASE_URL=mysql://root:yourpassword@localhost:3306/cara_clone

# 🔐 SESSION SECRET - BẮT BUỘC (đổi thành random string trong production)
SESSION_SECRET=your-super-secret-key-change-in-production

# 🔥 FIREBASE CONFIGURATION - BẮT BUỘC
# Lấy từ Firebase Console > Project Settings > General
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123

# 🌍 NODE ENVIRONMENT
NODE_ENV=development

# 🚀 SERVER PORT
PORT=5000
```

### Bước 5: Khởi Tạo Database Tables

Chạy các lệnh sau để tạo tables:

```bash
# Push schema to database
npm run db:push

# Tạo bảng comments
npm run create-comments-tables

# Tạo bảng saved posts
npm run create-saved-posts-table

# Tạo bảng follows
npm run create-follows-table

# Thêm cột thumbnail cho videos
npm run add-thumbnail-column
```

### Bước 6: Tạo Admin User

```bash
npm run create-admin
```

**Thông tin đăng nhập mặc định:**
- Username: `admin`
- Password: `admin123`

### Bước 7: Seed Dữ Liệu Mẫu (Tùy Chọn)

```bash
npm run seed
```

---

## Chạy Ứng Dụng

### Development Mode

```bash
npm run dev
```

Server sẽ chạy tại:
- 🌐 Frontend: `http://localhost:5000`
- 🔌 Backend API: `http://localhost:5000/api`

### Production Build

```bash
# Build
npm run build

# Start production server
npm start
```

---

## 🐳 Docker Deployment

### Quick Start with Docker

Docker is the easiest way to run the entire application locally without installing Node.js or MySQL separately.

#### Prerequisites

- **Docker** >= 20.10
- **Docker Compose** >= 2.0

#### Build and Run

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down
```

The application will be available at:
- 🌐 Application: `http://localhost:5000`
- 🗄️ MySQL: `localhost:3306`
- 🔧 phpMyAdmin: `http://localhost:8080`

#### Docker Services

| Service | Description | Port |
|---------|-------------|------|
| `app` | Main application (Frontend + Backend) | 5000 |
| `mysql` | MySQL 8.0 database | 3306 |
| `phpmyadmin` | phpMyAdmin database management | 8080 |

#### Database Setup in Docker

The MySQL database is automatically configured with these credentials:
- Database: `cara_clone`
- User: `cara_user`
- Password: `cara_password`
- Root password: `root`

These are already configured in [`docker-compose.yml`](docker-compose.yml:17).

#### Access phpMyAdmin

phpMyAdmin is available at `http://localhost:8080` with the following credentials:
- **Username**: `root`
- **Password**: `root`
- **Server**: `mysql`

You can use phpMyAdmin to:
- View and manage database tables
- Run SQL queries
- Import/export data
- Monitor database performance

#### Run Database Initialization Scripts

After starting the containers, you may need to run database initialization:

```bash
# Enter the app container
docker-compose exec app sh

# Run database setup commands
npm run db:push
npm run create-comments-tables
npm run create-saved-posts-tables
npm run create-follows-tables
npm run add-thumbnail-column

# Create admin user
npm run create-admin

# Exit container
exit
```

#### Useful Docker Commands

```bash
# View running containers
docker-compose ps

# View logs for all services
docker-compose logs

# View logs for specific service
docker-compose logs app
docker-compose logs mysql

# Restart services
docker-compose restart

# Stop and remove containers (keeps data)
docker-compose down

# Stop and remove everything including volumes (deletes data)
docker-compose down -v

# Rebuild without cache
docker-compose build --no-cache
docker-compose up -d
```

#### Troubleshooting

**Database connection issues:**
```bash
# Check MySQL container status
docker-compose logs mysql

# Restart MySQL
docker-compose restart mysql
```

**Application won't start:**
```bash
# Check application logs
docker-compose logs app

# Rebuild the application
docker-compose up -d --build --force-recreate
```

---

## 📜 Available Scripts

### Development
| Command | Mô Tả |
|---------|-------|
| `npm run dev` | Chạy development server (Frontend + Backend) |
| `npm run check` | Type check TypeScript files |

### Database Management
| Command | Mô Tả |
|---------|-------|
| `npm run db:push` | Push Drizzle schema to database |
| `npm run create-admin` | Tạo admin user |
| `npm run reset-admin` | Reset mật khẩu admin |
| `npm run seed` | Seed dữ liệu mẫu |
| `npm run create-comments-tables` | Tạo bảng comments |
| `npm run create-saved-posts-table` | Tạo bảng saved posts |
| `npm run create-follows-table` | Tạo bảng follows |
| `npm run add-thumbnail-column` | Thêm cột thumbnail |
| `npm run update-artworks-table` | Update artworks table |

### Build & Production
| Command | Mô Tả |
|---------|-------|
| `npm run build` | Build production (Frontend + Backend) |
| `npm start` | Start production server |

---

## 🔌 Tài Liệu API

### Base URL
```
http://localhost:5000/api
```

### 🔐 Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

#### Logout
```http
POST /api/auth/logout
```

#### Get Current User
```http
GET /api/auth/user
```

---

### 🎨 Artwork Endpoints

#### Get All Artworks
```http
GET /api/artworks
```

#### Like Artwork
```http
POST /api/artworks/:id/like
```

#### Unlike Artwork
```http
POST /api/artworks/:id/unlike
```

#### Save Artwork
```http
POST /api/artworks/:id/save
```

#### Unsave Artwork
```http
POST /api/artworks/:id/unsave
```

#### Get Saved Artworks
```http
GET /api/artworks/saved/all
```

#### Check if Saved
```http
GET /api/artworks/:id/check-saved
```

#### Increment Views
```http
POST /api/artworks/:id/views
```

#### Get Comments
```http
GET /api/artworks/:id/comments
```

#### Add Comment
```http
POST /api/artworks/:id/comments
Content-Type: application/json

{
  "content": "Great artwork!"
}
```

---

### 👤 User Endpoints

#### Get User Profile
```http
GET /api/users/:username
```

#### Follow User
```http
POST /api/users/:username/follow
```

#### Unfollow User
```http
POST /api/users/:username/unfollow
```

---

### 🛡️ Admin Endpoints (Protected)

#### Dashboard Stats
```http
GET /api/admin/stats
```

#### Get All Users
```http
GET /api/admin/users
```

#### Get All Artworks
```http
GET /api/admin/artworks
```

#### Create Artwork
```http
POST /api/admin/artworks
Content-Type: multipart/form-data

{
  "title": "My Artwork",
  "artist": "Artist Name",
  "description": "Description",
  "mediaType": "image",
  "status": "published",
  "file": <binary>
}
```

#### Update Artwork
```http
PUT /api/admin/artworks/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "status": "published"
}
```

#### Delete Artwork
```http
DELETE /api/admin/artworks/:id
```

#### Update User
```http
PUT /api/admin/users/:id
Content-Type: application/json

{
  "role": "artist",
  "status": "active"
}
```

#### Delete User
```http
DELETE /api/admin/users/:id
```

---

## 🚀 Deployment

Xem hướng dẫn chi tiết trong file [DEPLOYMENT.md](DEPLOYMENT.md)

### Quick Deploy Options

1. **VPS** (Ubuntu/Debian) - Full control
2. **Railway** - Free tier, auto-deploy
3. **Render** - Free tier, easy setup
4. **Vercel** (Frontend) + Railway/Render (Backend)

---

## 🏗️ Kiến Trúc Ứng Dụng

### Frontend Architecture

```
React Component Tree:

App.tsx (Root)
├── AuthProvider (Firebase Auth)
├── LocalAuthProvider (Local Auth)
├── ThemeProvider (Dark/Light mode)
└── TanStackQueryProvider
    └── Router (Wouter)
        ├── Landing Page
        ├── Explore Page
        ├── Profile Page
        ├── Saved Page
        └── Admin Dashboard
            ├── Dashboard
            ├── Users Management
            └── Artworks Management
```

### Backend Architecture

```
Express Server (server/index.ts)
├── Middleware
│   ├── Session Management
│   ├── Body Parser
│   └── CORS
├── Authentication (Passport)
│   ├── Local Strategy
│   └── Firebase Strategy
├── API Routes (server/routes.ts)
│   ├── /api/auth/*
│   ├── /api/artworks/*
│   ├── /api/users/*
│   └── /api/admin/*
├── Static File Serving
└── Vite Dev Server (Development)
```

### Database Layer

```
Drizzle ORM
├── Connection Pool (MySQL2/PG)
├── Schema Definitions (shared/schema.ts)
├── Query Builder
└── Type Safety
```

---

## 🔒 Bảo Mật

- ✅ Password hashing với **bcrypt**
- ✅ Session-based authentication
- ✅ CSRF protection
- ✅ Environment variables cho sensitive data
- ✅ Input validation với **Zod**
- ✅ SQL injection prevention (Drizzle ORM)
- ✅ HTTPS only trong production
- ✅ Secure session cookies

---

## 🧪 Testing

```bash
# Type checking
npm run check

# Build test
npm run build
```

---

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Mở Pull Request

---

## 📝 License

MIT License - Tự do sử dụng cho mục đích học tập hoặc thương mại.

---

## 📞 Support

- 📧 Email: support@cara-clone.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/cara-clone/issues)
- 📖 Docs: [Documentation](https://docs.cara-clone.com)

---

## 🙏 Acknowledgments

- UI Components: [shadcn/ui](https://ui.shadcn.com/)
- Icons: [Lucide](https://lucide.dev/)
- Inspiration: [Cara.app](https://cara.app/)
- Database ORM: [Drizzle ORM](https://orm.drizzle.team/)

---

## 📊 Project Statistics

- **Lines of Code**: ~15,000+
- **Components**: 30+
- **API Endpoints**: 25+
- **Database Tables**: 6
- **Dependencies**: 90+

---

**Made with ❤️ by the Cara Clone Team**
