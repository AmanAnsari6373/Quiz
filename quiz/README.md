# BlogHub - Modern Blogging Platform

A full-stack modern blogging platform built with React, TypeScript, and Tailwind CSS. Features a clean, Medium-style interface with dark/light theme support.

## 🚀 Features

- **User Authentication** - JWT-based login and signup
- **Create & Edit Blogs** - Rich text editor for blog creation
- **Blog Discovery** - Browse blogs by category, search, and trending
- **Social Features** - Like, comment, and bookmark blogs
- **User Profiles** - View user profiles and their published blogs
- **Dark/Light Mode** - Seamless theme switching
- **Responsive Design** - Fully responsive for mobile and desktop
- **Modern Animations** - Smooth transitions with Framer Motion

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Express.js backend (see API_DOCUMENTATION.md)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn UI components
│   ├── Navbar.tsx      # Navigation bar
│   └── BlogCard.tsx    # Blog card component
├── contexts/           # React contexts
│   ├── AuthContext.tsx # Authentication state
│   └── ThemeContext.tsx# Theme management
├── pages/              # Page components
│   ├── Home.tsx        # Homepage with blog list
│   ├── BlogDetail.tsx  # Single blog view
│   ├── CreateBlog.tsx  # Blog creation
│   ├── Login.tsx       # Login page
│   ├── Signup.tsx      # Signup page
│   ├── Profile.tsx     # User profile
│   └── Bookmarks.tsx   # Saved blogs
├── services/           # API services
│   ├── api.ts          # Axios configuration
│   ├── authService.ts  # Auth API calls
│   └── blogService.ts  # Blog API calls
└── hooks/              # Custom React hooks
```

## 🔌 Backend Setup

This frontend is ready to connect to your Express.js + MongoDB backend. See `API_DOCUMENTATION.md` for complete API specifications.

### Backend Requirements

Your Express.js backend should implement these routes:
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /blogs` - Get all blogs
- `POST /blogs` - Create blog
- `GET /blogs/:id` - Get single blog
- `PUT /blogs/:id` - Update blog
- `DELETE /blogs/:id` - Delete blog
- `POST /blogs/:id/like` - Like/unlike blog
- `POST /blogs/:id/comment` - Add comment
- `POST /blogs/:id/save` - Save/unsave blog
- `GET /users/:id/blogs` - Get user's blogs
- `GET /users/:id/saved` - Get saved blogs

## 📝 Environment Variables

Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

For production, update to your deployed backend URL.

## 🚀 Deployment

Simply open [Lovable](https://lovable.dev/projects/50b39510-3453-4a95-b945-864790ecbe58) and click on Share → Publish.

## 🌐 Custom Domain

Yes, you can connect a custom domain! Navigate to Project > Settings > Domains and click Connect Domain.

Read more: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain)

## 📱 Pages Overview

- **Home** (`/`) - Browse blogs, search, filter by category
- **Blog Detail** (`/blog/:id`) - Read full blog with comments
- **Create** (`/create`) - Write new blog posts
- **Profile** (`/profile/:id`) - View user profiles and their blogs
- **Bookmarks** (`/bookmarks`) - Access saved blogs
- **Login/Signup** (`/login`, `/signup`) - Authentication pages

## 🎨 Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Router** - Navigation
- **date-fns** - Date formatting

## 📚 Documentation

- `API_DOCUMENTATION.md` - Complete backend API specifications
- `.env.example` - Environment variables template

## 🤝 Contributing

This project is built with [Lovable](https://lovable.dev). You can edit it directly in Lovable or use your preferred IDE.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
"# Quiz" 
