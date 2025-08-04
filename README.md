# 🎯 HobbyConnect

**A Modern Full-Stack Platform Connecting Hobby Enthusiasts with Local Businesses**

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.4.2-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.4-purple.svg)](https://vitejs.dev/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange.svg)](https://www.mysql.com/)
[![Java](https://img.shields.io/badge/Java-17-red.svg)](https://www.oracle.com/java/)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Setup](#environment-setup)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Application Flow](#application-flow)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

HobbyConnect is a comprehensive platform that bridges the gap between hobby enthusiasts and local businesses offering hobby-related services, courses, and products. Whether you're looking to learn a new skill, find hobby supplies, or discover local workshops, HobbyConnect makes it easy to connect with the right businesses in your area.

### 🎯 Mission

To create a vibrant ecosystem where hobby enthusiasts can discover, connect, and engage with local businesses that share their passion.

## ✨ Features

### 👤 For Users (Hobby Enthusiasts)

- **🔍 Discovery**: Browse and search hobby offerings by category, location, and preferences
- **💾 Save Favorites**: Save interesting hobbies and services for later
- **📱 Responsive Design**: Seamless experience across desktop and mobile devices
- **🔐 Secure Authentication**: JWT-based authentication with password reset functionality
- **📧 Email Notifications**: Stay updated with relevant hobby opportunities

### 🏢 For Business Owners

- **📝 Offer Management**: Create, update, and manage hobby offerings
- **📊 Dashboard**: Monitor and manage your business profile and offerings
- **🖼️ Media Upload**: Upload images and media using Cloudinary integration
- **📈 Analytics**: Track engagement and interest in your offerings
- **🎯 Targeted Reach**: Connect with users interested in your specific hobby niche

### 🔧 Platform Features

- **🌍 Location-Based Search**: Find hobbies and services near you
- **🏷️ Category Management**: Organized hobby categories for easy navigation
- **📱 Progressive Web App**: App-like experience in the browser
- **🔒 Data Security**: Secure handling of user data and business information
- **📖 API Documentation**: Comprehensive Swagger/OpenAPI documentation

## 🛠️ Tech Stack

### Frontend

- **⚛️ React 19.1.0** - Modern UI library with hooks and context
- **⚡ Vite 7.0.4** - Fast build tool and development server
- **🎨 Styled Components** - CSS-in-JS styling solution
- **📱 Ionic React** - Mobile-first UI components
- **🛣️ React Router Dom** - Client-side routing
- **📝 Formik + Yup** - Form handling and validation
- **🌐 Axios** - HTTP client with interceptors

### Backend

- **🍃 Spring Boot 2.4.2** - Enterprise Java framework
- **🔐 Spring Security** - Authentication and authorization
- **🗃️ Spring Data JPA** - Data persistence layer
- **📝 Hibernate** - ORM framework
- **🔑 JWT (JSON Web Tokens)** - Stateless authentication
- **📧 Spring Mail** - Email functionality
- **📚 SpringDoc OpenAPI** - API documentation

### Database & Storage

- **🐬 MySQL 8.0+** - Relational database
- **☁️ Cloudinary** - Image and media storage
- **🔧 HikariCP** - High-performance connection pooling

### DevOps & Tools

- **🐳 Docker** - Containerization support
- **📦 Maven** - Dependency management and build automation
- **🔍 ESLint** - Code linting for frontend
- **🧪 JUnit & TestNG** - Backend testing frameworks

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Spring Backend │    │   MySQL Database│
│   (Port 5173)   │◄──►│   (Port 8090)   │◄──►│   (Port 3306)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                        │                        │
         │                        ▼                        │
         │              ┌─────────────────┐                │
         │              │   Cloudinary    │                │
         └──────────────►│  Media Storage  │                │
                        └─────────────────┘                │
                                                          │
                        ┌─────────────────┐                │
                        │   SMTP Server   │                │
                        │  (Email Service)│◄───────────────┘
                        └─────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- **Java 17+** ☕
- **Node.js 18+** 🟢
- **MySQL 8.0+** 🐬
- **Maven 3.6+** 📦
- **Git** 🌳

### Quick Start

1. **Clone the Repository**

   ```bash
   git clone https://github.com/yourusername/hobbyconnect.git
   cd hobbyconnect
   ```

2. **Database Setup**

   ```sql
   CREATE DATABASE hobbie_backend_db;
   CREATE USER 'hobbyconnect'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON hobbie_backend_db.* TO 'hobbyconnect'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Backend Setup**

   ```bash
   cd spring-backend

   # Copy environment file
   cp .env.example .env

   # Edit .env with your actual values
   # Set database credentials, API keys, etc.

   # Install dependencies and run
   ./mvnw spring-boot:run
   ```

4. **Frontend Setup**

   ```bash
   cd react-vite-frontend

   # Install dependencies
   npm install

   # Start development server
   npm run dev
   ```

5. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8090
   - API Documentation: http://localhost:8090/swagger-ui.html

## 🔧 Environment Setup

### Backend Environment Variables

Create a `.env` file in the `spring-backend` directory:

```properties
# Server Configuration
SERVER_PORT=8090

# Database Configuration
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
DB_URL=jdbc:mysql://localhost:3306/hobbie_backend_db?allowPublicKeyRetrieval=true&useSSL=false&createDatabaseIfNotExist=true&useUnicode=true&useJDBCCompliantTimezoneShift=true&useLegacyDatetimeCode=false&serverTimezone=Asia/Kolkata

# Cloudinary Configuration (for image storage)
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

# Email Configuration
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password

# JWT Configuration
JWT_SECRET=your_very_secure_jwt_secret_at_least_32_characters_long
```

### Setting Up Third-Party Services

#### Cloudinary Setup

1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get API credentials from dashboard
3. Add credentials to `.env` file

#### Email Setup (Gmail)

1. Enable 2-factor authentication on Gmail
2. Generate app password
3. Use app password in `.env` file

## 📚 API Documentation

The API is fully documented using OpenAPI/Swagger. Once the backend is running, visit:

**http://localhost:8090/swagger-ui.html**

### Key Endpoints

#### Authentication

- `POST /signup` - User registration
- `POST /business/signup` - Business registration
- `POST /login` - User login
- `POST /business/login` - Business login

#### Hobbies

- `GET /hobbies` - Get all hobbies
- `POST /hobbies` - Create new hobby (Business only)
- `GET /hobbies/{id}` - Get hobby details
- `PUT /hobbies/{id}` - Update hobby (Business only)
- `DELETE /hobbies/{id}` - Delete hobby (Business only)

#### User Management

- `GET /users/saved-hobbies` - Get user's saved hobbies
- `POST /users/save-hobby/{hobbyId}` - Save a hobby
- `DELETE /users/remove-hobby/{hobbyId}` - Remove saved hobby

## 📁 Project Structure

```
HobbyConnect/
├── 📁 react-vite-frontend/          # Frontend React application
│   ├── 📁 src/
│   │   ├── 📁 api/                  # API service layers
│   │   │   ├── 📁 authentication/   # Auth services
│   │   │   ├── 📁 hobby/           # Hobby-related services
│   │   │   └── 📁 users/           # User services
│   │   ├── 📁 components/          # React components
│   │   │   ├── 📁 protectedRoutes/ # Route protection
│   │   │   └── 📁 root/            # Main components
│   │   ├── 📁 css/                 # CSS modules
│   │   └── 📁 img/                 # Static images
│   ├── 📄 package.json
│   └── 📄 vite.config.js
│
├── 📁 spring-backend/               # Backend Spring Boot application
│   ├── 📁 src/main/java/backend/hobbiebackend/
│   │   ├── 📁 web/                 # REST controllers
│   │   ├── 📁 service/             # Business logic
│   │   ├── 📁 model/               # Entity models
│   │   ├── 📁 repository/          # Data access layer
│   │   ├── 📁 security/            # Security configuration
│   │   └── 📁 dto/                 # Data transfer objects
│   ├── 📁 src/main/resources/
│   │   └── 📄 application.properties
│   ├── 📄 pom.xml
│   ├── 📄 .env.example
│   └── 📄 Dockerfile
│
└── 📄 README.md                     # This file
```

## 🔄 Application Flow

### User Journey

1. **🏠 Landing Page** → User discovers the platform
2. **📝 Registration** → User creates account (Client or Business)
3. **🔍 Browse Hobbies** → User explores available hobby offerings
4. **🔍 Search & Filter** → User finds specific hobbies by location/category
5. **💾 Save Interests** → User saves hobbies for later reference
6. **📱 Engagement** → User contacts businesses or enrolls in activities

### Business Journey

1. **📝 Business Registration** → Business owner creates account
2. **🏢 Profile Setup** → Complete business profile and verification
3. **📝 Create Offerings** → Add hobby courses, services, or products
4. **🖼️ Media Upload** → Add images and descriptions
5. **📊 Manage Dashboard** → Monitor and update offerings
6. **👥 Connect with Users** → Engage with interested hobby enthusiasts

### Technical Flow

1. **Frontend Request** → React app sends API request
2. **Authentication** → JWT token validation
3. **Controller Layer** → Spring Boot controllers handle requests
4. **Service Layer** → Business logic processing
5. **Data Layer** → JPA/Hibernate database operations
6. **Response** → JSON response back to frontend

## 🔒 Security

### Authentication & Authorization

- **JWT Tokens** for stateless authentication
- **BCrypt Password Hashing** for secure password storage
- **Role-based Access Control** (User vs Business)
- **CORS Configuration** for cross-origin requests

### Data Protection

- **Environment Variables** for sensitive configuration
- **Input Validation** using Bean Validation
- **SQL Injection Prevention** via JPA/Hibernate
- **XSS Protection** through proper data handling

### Best Practices

- Regular security updates
- Secure communication (HTTPS in production)
- Rate limiting and request validation
- Comprehensive error handling without information leakage

## 🧪 Testing

### Backend Testing

```bash
cd spring-backend
./mvnw test
```

### Frontend Testing

```bash
cd react-vite-frontend
npm test
```

## 🚀 Deployment

### Production Deployment

1. **Environment Setup**

   ```bash
   # Set production environment variables
   export SPRING_PROFILES_ACTIVE=prod
   ```

2. **Backend Deployment**

   ```bash
   cd spring-backend
   ./mvnw clean package
   java -jar target/hobbie-backend-0.0.1-SNAPSHOT.jar
   ```

3. **Frontend Deployment**
   ```bash
   cd react-vite-frontend
   npm run build
   # Deploy dist/ folder to your hosting service
   ```

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style and conventions
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Backend Development** - Spring Boot, MySQL, Security
- **Frontend Development** - React, UI/UX, Responsive Design
- **DevOps** - Docker, Deployment, CI/CD
- **Design** - UI/UX, Branding, User Experience

## 📞 Support

For support and questions:

- 📧 Email: support@hobbyconnect.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/hobbyconnect/issues)
- 📖 Wiki: [Project Wiki](https://github.com/yourusername/hobbyconnect/wiki)

## 🚀 Future Roadmap

- [ ] Mobile Application (React Native)
- [ ] Payment Integration
- [ ] Advanced Search with AI
- [ ] Social Features (Reviews, Ratings)
- [ ] Real-time Chat System
- [ ] Event Management System
- [ ] Multi-language Support
- [ ] Analytics Dashboard

---

**Made with ❤️ by Chinmaya Subudhi**

_Connecting passions, building communities_ 🌟
