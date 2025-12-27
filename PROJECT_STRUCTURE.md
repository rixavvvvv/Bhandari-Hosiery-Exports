# Bhandari Hosiery Exports - Project Structure Guide

## 📁 Complete Project Architecture

```
bhandari-hosiery-website/
├── 📁 frontend/                      # React Application
│   ├── 📁 public/
│   │   ├── index.html               # Main HTML template with SEO meta tags
│   │   ├── manifest.json            # PWA manifest
│   │   └── favicon.ico              # Brand favicon
│   ├── 📁 src/
│   │   ├── App.js                   # Main app component with routing
│   │   ├── index.js                 # React app entry point
│   │   ├── 📁 components/           # Reusable UI components
│   │   │   ├── 📁 Header/          # Navigation header
│   │   │   │   ├── Header.js
│   │   │   │   └── Header.module.css
│   │   │   ├── 📁 Footer/          # Site footer
│   │   │   │   ├── Footer.js
│   │   │   │   └── Footer.module.css
│   │   │   └── 📁 ScrollToTop/     # Route change scroll utility
│   │   │       └── ScrollToTop.js
│   │   ├── 📁 pages/               # Page components
│   │   │   ├── 📁 Home/            # Premium landing page
│   │   │   │   ├── Home.js
│   │   │   │   └── Home.module.css
│   │   │   ├── 📁 About/           # Company story & leadership
│   │   │   │   ├── About.js
│   │   │   │   └── About.module.css
│   │   │   ├── 📁 Business/        # Product capabilities
│   │   │   │   ├── Business.js
│   │   │   │   └── Business.module.css
│   │   │   ├── 📁 Infrastructure/  # Manufacturing facilities
│   │   │   │   ├── Infrastructure.js
│   │   │   │   └── Infrastructure.module.css
│   │   │   ├── 📁 Investors/       # Financial information
│   │   │   │   ├── Investors.js
│   │   │   │   └── Investors.module.css
│   │   │   └── 📁 Contact/         # Business inquiries
│   │   │       ├── Contact.js
│   │   │       └── Contact.module.css
│   │   ├── 📁 styles/
│   │   │   └── global.css          # Global CSS variables & utilities
│   │   ├── 📁 utils/
│   │   │   ├── api.js              # API client & endpoints
│   │   │   └── validation.js       # Form validation utilities
│   │   ├── 📁 hooks/
│   │   │   └── index.js            # Custom React hooks
│   │   └── 📁 assets/              # Images, icons, files
│   └── package.json                # Frontend dependencies
│
├── 📁 backend/                      # Node.js API Server
│   ├── server.js                   # Express server setup
│   ├── 📁 routes/                  # API route handlers
│   │   ├── contact.js              # Contact form submissions
│   │   ├── admin.js                # Dashboard analytics
│   │   ├── newsletter.js           # Newsletter signups
│   │   └── inquiries.js            # Business inquiries
│   ├── 📁 models/                  # MongoDB data models
│   │   └── Contact.js              # Contact form schema
│   ├── .env.example                # Environment variables template
│   └── package.json                # Backend dependencies
│
└── README.md                       # Project documentation
```

## 🎯 Page Purpose & Target Audience

### 🏠 **Home Page** (`/`)
**Purpose**: Premium corporate landing page showcasing company excellence
- **Target**: International textile importers, global fashion brands
- **Key Elements**: Hero section with stats, value propositions, business overview
- **Design**: Visually distinct with gradient backgrounds, animated statistics

### 🏢 **About Us** (`/about`)
**Purpose**: Build trust through company history and leadership
- **Target**: New clients, potential partners, investors
- **Key Elements**: Company timeline, mission/vision, leadership team, achievements
- **Design**: Professional timeline, executive profiles, company values

### 💼 **Business/Capabilities** (`/business`)
**Purpose**: Showcase comprehensive manufacturing and export capabilities
- **Target**: B2B clients, procurement managers, brand partners
- **Key Elements**: Product categories, manufacturing capacity, quality standards
- **Design**: Product cards, capability metrics, certification badges

### 🏭 **Infrastructure** (`/infrastructure`)
**Purpose**: Demonstrate manufacturing excellence and facility capabilities
- **Target**: Quality-focused clients, audit teams, technical buyers
- **Key Elements**: Facility details, machinery specs, sustainability practices
- **Design**: Facility showcases, equipment galleries, green certifications

### 💰 **Investors** (`/investors`)
**Purpose**: Attract investment and showcase financial performance
- **Target**: Institutional investors, venture capitalists, financial partners
- **Key Elements**: Financial highlights, growth metrics, investment opportunities
- **Design**: Performance charts, investment cards, downloadable reports

### 📞 **Contact Us** (`/contact`)
**Purpose**: Facilitate business inquiries and partnership discussions
- **Target**: All potential clients and partners across verticals
- **Key Elements**: Contact form, office locations, inquiry routing
- **Design**: Comprehensive form, office cards, direct contact methods

## 🛠 Technical Architecture

### **Frontend Stack**
- **Framework**: React 18 with functional components
- **Styling**: CSS Modules for component-scoped styling
- **Routing**: React Router v6 for client-side navigation  
- **Animations**: AOS (Animate On Scroll) library
- **Icons**: React Icons (Font Awesome)
- **Build Tool**: Create React App

### **Backend Stack**
- **Runtime**: Node.js with Express.js framework
- **Database**: MongoDB with Mongoose ODM
- **Security**: Helmet, CORS, rate limiting
- **Validation**: Express-validator for input validation
- **Email**: Nodemailer for contact form notifications
- **Environment**: dotenv for configuration

### **Key Features**
- 📱 **Responsive Design**: Mobile-first approach with tablet/desktop optimization
- 🎨 **Professional UI**: Corporate color scheme with gold accents
- ⚡ **Performance**: Optimized images, lazy loading, efficient bundle size
- 🔒 **Security**: Input validation, rate limiting, XSS protection
- 📧 **Contact System**: Form validation, email notifications, admin dashboard
- 📊 **Analytics Ready**: Structured data, SEO optimization

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB database
- Email service (Gmail/SendGrid)

### Installation & Setup

1. **Clone and Install**
```bash
# Frontend setup
cd frontend
npm install
npm start

# Backend setup (new terminal)
cd backend
npm install
cp .env.example .env
# Configure environment variables
npm run dev
```

2. **Environment Configuration**
- Set up MongoDB connection
- Configure email service
- Set JWT secrets and API keys

3. **Development Workflow**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: MongoDB local/cloud instance

## 🎨 Design System

### **Color Palette**
- **Primary**: Navy Blue (#1B4D72) - Trust, professionalism
- **Secondary**: Deep Navy (#0F2A44) - Depth, sophistication  
- **Accent**: Gold (#D4A574) - Premium, excellence
- **Neutral**: Grays for content and backgrounds

### **Typography**
- **Headings**: Playfair Display (serif) - Elegant, corporate
- **Body**: Inter (sans-serif) - Modern, readable
- **UI**: System fonts fallback for performance

### **Component Philosophy**
- Modular CSS prevents style conflicts
- Reusable component patterns
- Consistent spacing and layout grid
- Accessible color contrasts and interactions

This structure provides a solid foundation for a professional B2B textile export company website that can scale and adapt to business needs.