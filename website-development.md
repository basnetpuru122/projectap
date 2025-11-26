# A.P. Enterprises Website - System Design Document

## 1. Overview

### 1.1 Purpose
This document outlines the high-level system design for A.P. Enterprises' e-commerce website. The platform will serve as a complete online business solution featuring user management, product catalog, shopping cart, payment processing, order management, and a comprehensive admin panel.

### 1.2 Scope
The website will include:
- Customer-facing frontend with authentication, product browsing, shopping cart, and checkout
- Admin panel for complete content management
- Payment gateway integrations (international and Nepali)
- Responsive design for all device types
- Refund request system

## 2. System Architecture

### 2.1 Technology Stack
| Layer | Technology |
|-------|------------|
| Frontend | React/Next.js |
| Backend | Python Django |
| Database | PostgreSQL |
| Authentication | JWT |
| Hosting | TBD |

### 2.2 High-Level Components
```mermaid
graph TD
    A[Frontend - React/Next.js] --> B[API Gateway]
    B --> C[Django Backend]
    C --> D[(PostgreSQL Database)]
    C --> E[Payment Gateways]
    E --> F[eSewa/Khalti/IME Pay]
    E --> G[PayPal/Visa/MasterCard]
```

### 2.3 Frontend Component Structure
- Header with navigation and user controls
- Footer with company information and links
- Product listing pages with filtering
- Product detail pages with image gallery
- Shopping cart sidebar or modal
- Checkout wizard with multiple steps
- User dashboard with profile and order history
- Responsive mobile menu
- Search functionality with autocomplete

## 3. Functional Requirements

### 3.1 User Features

#### 3.1.1 Authentication System
- User registration with email verification
- Secure login/logout functionality
- Password reset via email
- Profile management (name, email, address, phone, password)

#### 3.1.2 Product Browsing
- Category-based product listing
- Advanced search functionality
- Filtering options (price range, category, ratings)
- Product detail pages with images, descriptions, pricing

#### 3.1.3 Shopping Cart & Checkout
- Add/remove products from cart
- Update quantities
- Apply promotional codes
- Secure checkout process
- Multiple shipping options

#### 3.1.4 Order Management
- Order history tracking
- Payment history
- Refund request submission
- Refund status tracking

### 3.2 Product Management

#### 3.2.1 Product Catalog
- Dynamic product categories
- Product details (price, stock, SKU, discounts, descriptions, photos)
- Customer reviews and ratings system

### 3.3 Payment Processing

#### 3.3.1 International Payments
- Visa/MasterCard integration
- PayPal payment processing

#### 3.3.2 Nepali Payment Gateways
- eSewa integration
- Khalti integration
- IME Pay integration

#### 3.3.3 Refund System
- User-initiated refund requests
- Admin approval/rejection workflow
- Automated refund processing (where supported)
- Manual refund option for administrators

### 3.4 Admin Panel (CMS)

#### 3.4.1 Dashboard
- Analytics overview
- Sales reports
- User activity metrics

#### 3.4.2 Content Management
- Product management (CRUD operations)
- Category management
- Customer management
- Order management
- Refund request handling
- Homepage banner/slider management
- Company information management (mission, vision, profile)
- Team member management (photo, name, role, contact)
- Location management (Google Maps integration)

#### 3.4.3 Website Configuration
- Logo and favicon management
- Contact information updates
- Social media link management
- Email configuration

### 3.5 Company Pages

#### 3.5.1 Homepage
- Hero section with call-to-action buttons
- Featured services showcase with icons
- Top products display carousel
- Partner organizations logo grid
- Testimonials section

#### 3.5.2 Core Pages
- About Us with company timeline
- Our Team with photo gallery
- Import/Export Services with detailed descriptions
- Multi-Sell & Supplies with process flow
- Online Store with category navigation
- Contact Us with embedded map and contact form
- Refund Policy with step-by-step process
- Terms & Conditions with legal clauses
- Privacy Policy with data protection information

## 4. Non-Functional Requirements

### 4.1 Design & User Experience
- Fully responsive design for mobile, tablet, and desktop
- Smooth animations and transitions
- Modern UI with professional business color scheme (green, white, yellow)
- Intuitive navigation and user flows

### 4.2 Responsive Design Specifications

#### 4.2.1 Breakpoints
- Mobile: Up to 768px
- Tablet: 769px to 1024px
- Desktop: 1025px and above

#### 4.2.2 Mobile-First Approach
- Touch-friendly interface elements
- Collapsible navigation menus
- Optimized form layouts for small screens
- Appropriate font sizing and spacing

#### 4.2.3 Performance Optimization
- Image compression and lazy loading
- Minified CSS and JavaScript
- Caching strategies
- CDN integration for static assets

### 4.2 Performance
- Fast loading times (< 3 seconds for primary pages)
- Optimized images and assets
- Efficient database queries

### 4.3 Security
- Secure authentication (JWT) with token expiration
- Data encryption for sensitive information (AES-256)
- PCI compliance for payment processing
- Protection against common web vulnerabilities (XSS, CSRF, SQL Injection)
- Rate limiting for API endpoints
- Input validation and sanitization
- Secure password storage with hashing (bcrypt)
- HTTPS enforcement for all communications
- Regular security audits and penetration testing

## 5. Database Design

### 5.1 Entity Relationship Diagram
```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ CART : has
    USER ||--o{ REVIEW : writes
    USER ||--o{ REFUND : requests
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ ORDER_ITEM : includes
    PRODUCT ||--o{ CART_ITEM : includes
    PRODUCT ||--o{ REVIEW : receives
    ORDER ||--o{ ORDER_ITEM : contains
    ORDER ||--|| PAYMENT : has
    PAYMENT ||--o{ REFUND : processed
    
    USER {
        int id PK
        string username
        string email
        string password_hash
        string first_name
        string last_name
        string phone
        string address
        datetime created_at
        datetime updated_at
    }
    
    CATEGORY {
        int id PK
        string name
        string description
        string image
        boolean is_active
        datetime created_at
    }
    
    PRODUCT {
        int id PK
        string name
        string description
        decimal price
        int stock_quantity
        string sku
        decimal discount_percent
        int category_id FK
        boolean is_active
        datetime created_at
        datetime updated_at
    }
    
    CART {
        int id PK
        int user_id FK
        datetime created_at
        datetime updated_at
    }
    
    CART_ITEM {
        int id PK
        int cart_id FK
        int product_id FK
        int quantity
        decimal price_at_time
    }
    
    ORDER {
        int id PK
        int user_id FK
        string order_number
        decimal total_amount
        string status
        string shipping_address
        datetime created_at
        datetime updated_at
    }
    
    ORDER_ITEM {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        decimal price_at_time
    }
    
    PAYMENT {
        int id PK
        int order_id FK
        string payment_method
        string transaction_id
        decimal amount
        string status
        datetime paid_at
    }
    
    REVIEW {
        int id PK
        int user_id FK
        int product_id FK
        int rating
        string comment
        datetime created_at
    }
    
    REFUND {
        int id PK
        int user_id FK
        int order_id FK
        string reason
        string status
        decimal refund_amount
        string admin_notes
        datetime created_at
        datetime updated_at
    }
```

## 6. API Design

### 6.1 Authentication Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register/` | POST | User registration with email verification |
| `/api/auth/login/` | POST | User login returning JWT token |
| `/api/auth/logout/` | POST | User logout invalidating token |
| `/api/auth/password-reset/` | POST | Request password reset with email |
| `/api/auth/password-reset-confirm/` | POST | Confirm password reset with token |
| `/api/auth/verify-email/{token}/` | GET | Verify email address with token |

### 6.2 User Profile Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/profile/` | GET | Get authenticated user profile |
| `/api/user/profile/` | PUT | Update user profile information |
| `/api/user/address/` | GET | Get user shipping addresses |
| `/api/user/address/` | POST | Add new shipping address |
| `/api/user/address/{id}/` | PUT | Update existing shipping address |
| `/api/user/address/{id}/` | DELETE | Delete shipping address |

### 6.3 Product Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products/` | GET | List products with filtering and pagination |
| `/api/products/{id}/` | GET | Get detailed product information |
| `/api/products/{id}/reviews/` | GET | Get product reviews and ratings |
| `/api/categories/` | GET | List all product categories |
| `/api/categories/{id}/products/` | GET | Get products in specific category |

### 6.4 Cart Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/cart/` | GET | Get user's current cart |
| `/api/cart/add/` | POST | Add item to cart with quantity |
| `/api/cart/remove/{id}/` | DELETE | Remove item from cart |
| `/api/cart/update/{id}/` | PUT | Update cart item quantity |
| `/api/cart/clear/` | DELETE | Clear all items from cart |

### 6.5 Order Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/orders/` | GET | List authenticated user's orders with pagination |
| `/api/orders/` | POST | Create new order from cart |
| `/api/orders/{id}/` | GET | Get detailed order information |
| `/api/orders/{id}/track/` | GET | Track order status and shipment |
| `/api/orders/{id}/cancel/` | POST | Cancel order if eligible |

### 6.6 Payment Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/payment/methods/` | GET | List available payment methods |
| `/api/payment/process/` | POST | Process payment with selected method |
| `/api/payment/refund-request/` | POST | Submit refund request for order |
| `/api/payment/webhook/{gateway}/` | POST | Webhook endpoint for payment gateways |

### 6.7 Admin Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/admin/dashboard/` | GET | Admin dashboard statistics |
| `/api/admin/products/` | GET | List all products for admin |
| `/api/admin/products/` | POST | Create new product |
| `/api/admin/products/{id}/` | PUT | Update product details |
| `/api/admin/products/{id}/` | DELETE | Delete product |
| `/api/admin/orders/` | GET | List all orders |
| `/api/admin/orders/{id}/` | PUT | Update order status |
| `/api/admin/users/` | GET | List all users |
| `/api/admin/refunds/` | GET | List all refund requests |
| `/api/admin/refunds/{id}/` | PUT | Update refund request status |

## 7. Admin Panel Structure

### 7.1 Dashboard Modules
- Analytics overview with charts and graphs
- Recent orders with status indicators
- Inventory alerts for low stock items
- Customer statistics and growth metrics
- Revenue tracking and conversion rates

### 7.2 Management Sections
- Products Management (CRUD operations with bulk actions)
- Categories Management (hierarchical structure)
- Orders Management (status updates, shipping tracking)
- Customers Management (user profiles, activity logs)
- Refunds Management (approval workflow, status tracking)
- Content Management (pages, banners, sliders)
- Team Management (staff profiles, roles, permissions)
- Company Information (mission, vision, contact details)
- Settings (payment gateways, website configuration, email templates)

### 7.3 User Interface Components
- Role-based access control
- Intuitive navigation sidebar
- Responsive admin layout
- Rich text editor for content creation
- Media library for image management
- Search and filtering capabilities
- Export functionality (CSV, Excel)

## 8. Payment Gateway Integration Strategy

### 8.1 Implementation Approach
- Modular payment gateway system
- Standardized payment processing interface
- Gateway-specific adapter pattern
- Unified payment status tracking
- Transaction logging for audit purposes

### 8.2 International Gateways
- Stripe/PayPal for credit/debit cards
- Standardized webhook handling for payment confirmations
- Currency conversion support
- Multi-language payment forms

### 8.3 Nepali Gateways
- eSewa integration with redirect/callback mechanism
- Khalti integration with mobile payment support
- IME Pay integration for bank transfers
- Local currency (NPR) handling
- Nepal-specific payment flow optimization

### 8.4 Refund Processing
- Automated refund initiation where supported
- Manual refund processing workflow
- Refund status tracking and notifications
- Partial and full refund support
- Refund reason categorization

## 9. Deployment & Infrastructure

### 9.1 Hosting Requirements
- Web server for frontend/backend
- PostgreSQL database server
- SSL certificate for secure connections
- CDN for static asset delivery

### 9.2 Environment Configuration
- Development, staging, and production environments
- Environment-specific configuration files
- Automated deployment scripts

## 10. Deliverables

### 10.1 Source Code
- Complete frontend and backend codebase
- Well-documented folder structure
- README with setup instructions

### 10.2 Documentation
- API documentation
- Database schema documentation
- Payment gateway setup guides
- Admin user manual

### 10.3 Demo Assets
- Admin login credentials
- Sample user account
- Pre-populated test data

## 11. Testing Strategy

### 11.1 Unit Testing
- Backend API endpoint testing
- Database query validation
- Business logic verification
- Payment gateway integration testing

### 11.2 Integration Testing
- End-to-end user flows
- Payment processing workflows
- Admin panel functionality
- Cross-browser compatibility

### 11.3 Performance Testing
- Load testing for concurrent users
- Database query optimization
- Page load speed optimization
- Stress testing for peak traffic

### 11.4 Security Testing
- Penetration testing
- Vulnerability scanning
- Authentication and authorization testing
- Data encryption verification

## 12. Conclusion

This design document provides a comprehensive blueprint for developing the A.P. Enterprises website. The proposed architecture leverages modern technologies to deliver a robust, scalable, and secure e-commerce platform with extensive admin capabilities. By following the outlined specifications, the development team will be able to create a feature-rich website that meets all business requirements while ensuring an excellent user experience across all devices.

The modular approach to payment gateway integration ensures flexibility for future expansion, while the detailed admin panel design enables non-technical users to manage all aspects of the website effectively. The responsive design strategy guarantees optimal performance across all device types, supporting the business goal of reaching customers wherever they are.
