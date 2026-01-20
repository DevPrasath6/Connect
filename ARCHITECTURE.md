# Connect - MERN Stack Architecture

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER (Frontend)                            │
│                          React + Vite + Redux                               │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────┐  │
│  │   UI Components      │  │   Redux Store        │  │   Custom Hooks   │  │
│  ├──────────────────────┤  ├──────────────────────┤  ├──────────────────┤  │
│  │ • Home               │  │ • authSlice          │  │ • useGetAllPost  │  │
│  │ • Profile            │  │ • postSlice          │  │ • useGetAllMsg   │  │
│  │ • Feed               │  │ • chatSlice          │  │ • useGetRTM      │  │
│  │ • Messages           │  │ • rtnSlice           │  │ • useEffects     │  │
│  │ • Explore            │  │ • socketSlice        │  │ • useProfile     │  │
│  │ • Notifications      │  │                      │  │ • useGetSuggested│  │
│  │ • CreatePost         │  │                      │  │                  │  │
│  │ • EditProfile        │  │                      │  │                  │  │
│  └──────────────────────┘  └──────────────────────┘  └──────────────────┘  │
│           ▲                           ▲                        ▲             │
│           │ Routes                    │ State Management       │ Data Fetch  │
│           └───────────────────────────┴────────────────────────┘             │
│                                       │                                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                    HTTP/WebSocket (Axios + Socket.IO)
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       SERVER LAYER (Backend)                                 │
│                    Node.js + Express + Socket.IO                            │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                        Route Layer                                      │ │
│  │  /api/users  │  /api/posts  │  /api/messages  │  /api/comments        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                    Middleware Layer                                     │ │
│  │  ┌─────────────────┐        ┌──────────────────┐                       │ │
│  │  │ isAuthenticated │        │ multer (Upload)  │                       │ │
│  │  │ (JWT)           │        │ (Image/Files)    │                       │ │
│  │  └─────────────────┘        └──────────────────┘                       │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                    Controller Layer                                     │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐         │ │
│  │  │ user.ctrl    │  │ post.ctrl    │  │ message.ctrl         │         │ │
│  │  ├──────────────┤  ├──────────────┤  ├──────────────────────┤         │ │
│  │  │ • register   │  │ • createPost │  │ • sendMessage        │         │ │
│  │  │ • login      │  │ • likePost   │  │ • getMessages        │         │ │
│  │  │ • profile    │  │ • deletePost │  │ • markAsRead         │         │ │
│  │  │ • follow     │  │ • getPost    │  │ • deleteMessage      │         │ │
│  │  │ • unfollow   │  │ • bookmark   │  │                      │         │ │
│  │  │ • suggested  │  │ • comment    │  │                      │         │ │
│  │  └──────────────┘  └──────────────┘  └──────────────────────┘         │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                      Model Layer                                        │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐ │ │
│  │  │ User     │ │ Post     │ │ Comment  │ │ Message  │ │ Conversation │ │ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────────┘ │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                      Utils Layer                                        │ │
│  │  ┌──────────────────┐  ┌─────────────┐  ┌──────────────────┐         │ │
│  │  │ db.js            │  │ cloudinary  │  │ datauri.js       │         │ │
│  │  │ (DB Connection)  │  │ (Image CDN) │  │ (File Convert)   │         │ │
│  │  └──────────────────┘  └─────────────┘  └──────────────────┘         │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                    Real-Time Layer (Socket.IO)                          │ │
│  │  socket.js - Handles:                                                   │ │
│  │  • Notifications (like, comment, follow)                               │ │
│  │  • Message delivery (typing, sent, delivered)                          │ │
│  │  • Online/Offline status                                               │ │
│  │  • Activity updates                                                     │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                       │                                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                              MongoDB Connection
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                                         │
│                          MongoDB                                             │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Collections:                                                                │
│  ├── users          (User credentials, profiles, followers/following)       │
│  ├── posts          (Posts with caption, image, author, likes, comments)   │
│  ├── comments       (Comments on posts)                                     │
│  ├── messages       (Direct messages between users)                         │
│  └── conversations  (Conversation threads with participants)                │
│                                                                               │
│  External Services:                                                          │
│  ├── Cloudinary     (Image storage and CDN)                                │
│  └── JWT Auth       (Token-based authentication)                            │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. User Authentication Flow

```
┌────────────────┐
│  User Login    │
└────────┬───────┘
         │ Email + Password
         ▼
┌────────────────────────────┐
│ Frontend Login Component    │
│ (POST /api/users/login)     │
└────────┬───────────────────┘
         │ Axios Request
         ▼
┌────────────────────────────────┐
│ Backend: user.controller       │
│ Validate credentials           │
└────────┬───────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ MongoDB: Query User            │
│ Verify Password                │
└────────┬───────────────────────┘
         │ Match Found
         ▼
┌────────────────────────────────┐
│ Generate JWT Token             │
│ Return User Data               │
└────────┬───────────────────────┘
         │ Response
         ▼
┌────────────────────────────────┐
│ Redux Store: authSlice         │
│ Save auth data + token         │
└────────┬───────────────────────┘
         │
         ▼
┌────────────────────────────────┐
│ Redirect to Home/Feed          │
│ User Authenticated             │
└────────────────────────────────┘
```

### 2. Post Creation & Feed Update Flow

```
┌──────────────────┐
│ User Creates Post│
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────────┐
│ CreatePost Component             │
│ • Select image (multer upload)   │
│ • Write caption                  │
│ • Click Submit                   │
└────────┬───────────────────────┘
         │ POST /api/posts/
         ▼
┌──────────────────────────────────┐
│ Backend: post.controller         │
│ isAuthenticated middleware       │
└────────┬───────────────────────┘
         │ Verified JWT token
         ▼
┌──────────────────────────────────┐
│ Store image with Cloudinary      │
│ Save post to MongoDB             │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ Socket.IO Broadcast              │
│ Emit: "postCreated"              │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ Frontend Redux: postSlice        │
│ Add post to feed state           │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ All Connected Users See New Post │
│ Real-time Feed Update            │
└──────────────────────────────────┘
```

### 3. Real-Time Messaging Flow

```
┌────────────────────┐
│ User A Sends Msg   │
└────────┬───────────┘
         │
         ▼
┌─────────────────────────────────┐
│ ChatPage Component              │
│ Socket.IO: emit('sendMessage')  │
└────────┬───────────────────────┘
         │ WebSocket Connection
         ▼
┌──────────────────────────────────┐
│ Backend: socket.js               │
│ Receive message event            │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ Save Message to MongoDB          │
│ Update Conversation              │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ Socket.IO Broadcast              │
│ Emit to User B: message received │
└────────┬───────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ User B Frontend                  │
│ Update ChatPage with new message │
│ Update notification              │
└──────────────────────────────────┘
```

### 4. Like/Notification Flow

```
┌───────────────────┐
│ User Likes Post   │
└────────┬──────────┘
         │
         ▼
┌───────────────────────────────┐
│ Post Component                │
│ Click Like Button             │
└────────┬──────────────────────┘
         │ POST /api/posts/:id/like
         ▼
┌───────────────────────────────┐
│ Backend: post.controller      │
│ Add user to likes array       │
└────────┬──────────────────────┘
         │
         ▼
┌───────────────────────────────┐
│ MongoDB: Update Post          │
│ Save like relationship        │
└────────┬──────────────────────┘
         │
         ▼
┌───────────────────────────────┐
│ Socket.IO: Emit Notification  │
│ To post author: "postLiked"   │
└────────┬──────────────────────┘
         │
         ▼
┌───────────────────────────────┐
│ Author's Frontend             │
│ rtnSlice updates              │
│ Notification badge +1         │
│ Real-time alert               │
└───────────────────────────────┘
```

---

## Component Communication Map

```
┌─────────────────────────────────────────────────────────┐
│                    Redux Store                           │
│  ┌──────────────┬──────────────┬──────────────────────┐ │
│  │ authSlice    │ postSlice    │ chatSlice            │ │
│  │ • user info  │ • posts      │ • conversations      │ │
│  │ • token      │ • feed       │ • messages           │ │
│  │ • auth state │ • bookmarks  │ • active chat        │ │
│  ├──────────────┼──────────────┼──────────────────────┤ │
│  │ socketSlice  │ rtnSlice     │                      │ │
│  │ • socket     │ • notifications                       │ │
│  │ • connection │ • pending notifications              │ │
│  └──────────────┴──────────────┴──────────────────────┘ │
└─────────────────────────────────────────────────────────┘
         ▲                                   ▲
         │ Dispatch Actions                  │ Subscribe
         │                                   │
┌────────┴──────────────────────────────────┴───────────┐
│                   Components                          │
│                                                        │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  │
│  │ Home        │  │ Profile     │  │ Messages     │  │
│  │ • Feed      │  │ • Posts     │  │ • ChatPage   │  │
│  │ • Posts     │  │ • Follow    │  │ • Convo List │  │
│  └─────────────┘  └─────────────┘  └──────────────┘  │
│                                                        │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  │
│  │ CreatePost  │  │ Explore     │  │ Notifications│  │
│  │ • Upload    │  │ • Search    │  │ • Activity   │  │
│  │ • Caption   │  │ • Suggested │  │ • RTM events │  │
│  └─────────────┘  └─────────────┘  └──────────────┘  │
│                                                        │
└────────────────────────────────────────────────────────┘
         ▲
         │ API Calls via axios
         │ WebSocket Events via Socket.IO
         │
         └──→ Backend API endpoints
              Socket.IO event handlers
```

---

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Socket.IO Client** - Real-time communication
- **UI Components** - Custom shadcn/ui-style components

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - Authentication
- **Multer** - File upload handling
- **Cloudinary** - Image hosting & CDN

### External Services
- **Cloudinary** - Image storage and manipulation
- **MongoDB Atlas** - Cloud database (recommended)

---

## Key Features & Technical Implementation

| Feature | Frontend | Backend | Database | Real-time |
|---------|----------|---------|----------|-----------|
| **User Auth** | Login/Signup Components | JWT validation, password hashing | User model, auth endpoints | - |
| **Posts** | Feed, CreatePost, Post Component | CRUD operations, image upload | Post model, relationships | Socket events |
| **Comments** | CommentDialog, Comment Component | Comment controller | Comment model | Socket notifications |
| **Likes** | Like button in Post | Like controller, array update | Post.likes array | Socket broadcast |
| **Messaging** | ChatPage, Messages | Message controller, Conversation | Message, Conversation models | WebSocket delivery |
| **Notifications** | Notification Component | Socket.IO events | RTN slice (in-memory) | Socket events |
| **Profile** | Profile, EditProfile Components | User profile endpoints | User model updates | - |
| **Follow** | Profile buttons | Follow/Unfollow logic | User.followers/following | Socket broadcast |
| **Search** | Search Component | Query users/posts | MongoDB text search | - |
