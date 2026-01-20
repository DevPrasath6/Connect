# API Documentation - Connect Application

## Base URL
```
http://localhost:8000/api
https://connect-api.example.com/api
```

## Authentication
All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

## Table of Contents
1. [User Endpoints](#user-endpoints)
2. [Post Endpoints](#post-endpoints)
3. [Comment Endpoints](#comment-endpoints)
4. [Message Endpoints](#message-endpoints)
5. [Error Handling](#error-handling)
6. [Testing Guide](#testing-guide)

---

# USER ENDPOINTS

## 1. User Registration

### POST `/users/register`

Register a new user account.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "gender": "male"
}
```

**Validation Rules:**
- `username`: Required, 3-30 characters, unique
- `email`: Required, valid email format, unique
- `password`: Required, minimum 8 characters
- `gender`: Required, must be "male" or "female"

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "gender": "male",
    "profilePicture": "",
    "bio": "",
    "followers": [],
    "following": [],
    "posts": [],
    "bookmarks": [],
    "createdAt": "2024-01-09T10:30:00Z",
    "updatedAt": "2024-01-09T10:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "User with this email already exists",
  "error": "DUPLICATE_EMAIL"
}
```

---

## 2. User Login

### POST `/users/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJpYXQiOjE3MDQ4MDIyMDB9.signature...",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "profilePicture": "https://cloudinary.com/profile.jpg",
    "bio": "Developer | Tech Enthusiast",
    "gender": "male",
    "followers": ["507f1f77bcf86cd799439012"],
    "following": ["507f1f77bcf86cd799439013"],
    "posts": ["607f1f77bcf86cd799439020"],
    "bookmarks": ["607f1f77bcf86cd799439021"]
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid email or password",
  "error": "INVALID_CREDENTIALS"
}
```

---

## 3. Get User Profile

### GET `/users/:userId`

Retrieve user profile information.

**Authentication:** Optional (shows different data if authenticated)

**Path Parameters:**
```
userId: ObjectId - User ID to fetch
Example: /users/507f1f77bcf86cd799439011
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "profilePicture": "https://cloudinary.com/profile.jpg",
    "bio": "Developer | Tech Enthusiast",
    "gender": "male",
    "followers": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "username": "jane_smith",
        "profilePicture": "https://cloudinary.com/jane.jpg"
      }
    ],
    "following": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "username": "tech_guru",
        "profilePicture": "https://cloudinary.com/tech.jpg"
      }
    ],
    "posts": ["607f1f77bcf86cd799439020", "607f1f77bcf86cd799439021"],
    "isFollowing": false,
    "isFollowedBy": true,
    "createdAt": "2024-01-01T10:00:00Z",
    "updatedAt": "2024-01-09T15:30:00Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "User not found",
  "error": "USER_NOT_FOUND"
}
```

---

## 4. Update User Profile

### PUT `/users/:userId`

Update user profile information.

**Authentication:** Required (JWT)

**Request Body (all fields optional):**
```json
{
  "username": "john_doe_updated",
  "bio": "Senior Developer | Open Source Contributor",
  "profilePicture": "https://cloudinary.com/new-profile.jpg",
  "gender": "male"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe_updated",
    "email": "john@example.com",
    "profilePicture": "https://cloudinary.com/new-profile.jpg",
    "bio": "Senior Developer | Open Source Contributor",
    "gender": "male",
    "followers": ["507f1f77bcf86cd799439012"],
    "following": ["507f1f77bcf86cd799439013"],
    "posts": ["607f1f77bcf86cd799439020"],
    "bookmarks": ["607f1f77bcf86cd799439021"],
    "updatedAt": "2024-01-09T16:45:00Z"
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "You can only update your own profile",
  "error": "FORBIDDEN"
}
```

---

## 5. Follow User

### POST `/users/:userId/follow`

Follow another user.

**Authentication:** Required (JWT)

**Path Parameters:**
```
userId: ObjectId - User ID to follow
```

**Request Body:** (empty)
```json
{}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "User followed successfully",
  "data": {
    "following": [
      "507f1f77bcf86cd799439011",
      "507f1f77bcf86cd799439013",
      "507f1f77bcf86cd799439014"
    ]
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Cannot follow yourself",
  "error": "INVALID_ACTION"
}
```

---

## 6. Unfollow User

### POST `/users/:userId/unfollow`

Unfollow a user.

**Authentication:** Required (JWT)

**Path Parameters:**
```
userId: ObjectId - User ID to unfollow
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "User unfollowed successfully",
  "data": {
    "following": [
      "507f1f77bcf86cd799439013",
      "507f1f77bcf86cd799439014"
    ]
  }
}
```

---

## 7. Get Suggested Users

### GET `/users/suggested`

Get list of suggested users to follow.

**Authentication:** Required (JWT)

**Query Parameters:**
```
limit: number (default: 10, max: 50)
Example: /users/suggested?limit=10
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "username": "design_expert",
      "profilePicture": "https://cloudinary.com/design.jpg",
      "bio": "UI/UX Designer",
      "commonFriends": 3
    },
    {
      "_id": "507f1f77bcf86cd799439016",
      "username": "content_creator",
      "profilePicture": "https://cloudinary.com/creator.jpg",
      "bio": "Content Creator | Influencer",
      "commonFriends": 2
    }
  ]
}
```

---

# POST ENDPOINTS

## 1. Create Post

### POST `/posts`

Create a new post with image and caption.

**Authentication:** Required (JWT)

**Request Headers:**
```
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

**Form Data:**
```
image: File (JPEG, PNG, GIF - Max 5MB)
caption: String (Optional, Max 500 chars)
```

**cURL Example:**
```bash
curl -X POST http://localhost:8000/api/posts \
  -H "Authorization: Bearer eyJhbGc..." \
  -F "image=@/path/to/image.jpg" \
  -F "caption=Beautiful sunset at the beach!"
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439020",
    "caption": "Beautiful sunset at the beach!",
    "image": "https://res.cloudinary.com/connect/image/upload/v1704807000/posts/xyz123.jpg",
    "author": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "profilePicture": "https://cloudinary.com/profile.jpg"
    },
    "likes": [],
    "comments": [],
    "createdAt": "2024-01-09T10:30:00Z",
    "updatedAt": "2024-01-09T10:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Image file is required",
  "error": "MISSING_IMAGE"
}
```

---

## 2. Get All Posts (Feed)

### GET `/posts`

Get feed with posts from following users.

**Authentication:** Required (JWT)

**Query Parameters:**
```
page: number (default: 1)
limit: number (default: 10, max: 50)
Example: /posts?page=1&limit=10
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "607f1f77bcf86cd799439020",
      "caption": "Beautiful sunset at the beach!",
      "image": "https://res.cloudinary.com/connect/image/upload/v1704807000/posts/xyz123.jpg",
      "author": {
        "_id": "507f1f77bcf86cd799439012",
        "username": "jane_smith",
        "profilePicture": "https://cloudinary.com/jane.jpg"
      },
      "likes": [
        "507f1f77bcf86cd799439011",
        "507f1f77bcf86cd799439013"
      ],
      "comments": [
        {
          "_id": "707f1f77bcf86cd799439050",
          "text": "Amazing view!",
          "author": {
            "_id": "507f1f77bcf86cd799439011",
            "username": "john_doe"
          },
          "createdAt": "2024-01-09T11:00:00Z"
        }
      ],
      "isLiked": true,
      "likeCount": 2,
      "commentCount": 1,
      "createdAt": "2024-01-09T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalPosts": 45,
    "totalPages": 5
  }
}
```

---

## 3. Get Single Post

### GET `/posts/:postId`

Retrieve a specific post with all details.

**Authentication:** Optional

**Path Parameters:**
```
postId: ObjectId - Post ID to fetch
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "607f1f77bcf86cd799439020",
    "caption": "Beautiful sunset at the beach!",
    "image": "https://res.cloudinary.com/connect/image/upload/v1704807000/posts/xyz123.jpg",
    "author": {
      "_id": "507f1f77bcf86cd799439012",
      "username": "jane_smith",
      "profilePicture": "https://cloudinary.com/jane.jpg",
      "bio": "Photography Enthusiast"
    },
    "likes": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "username": "john_doe"
      },
      {
        "_id": "507f1f77bcf86cd799439013",
        "username": "tech_guru"
      }
    ],
    "comments": [
      {
        "_id": "707f1f77bcf86cd799439050",
        "text": "Amazing view! 😍",
        "author": {
          "_id": "507f1f77bcf86cd799439011",
          "username": "john_doe",
          "profilePicture": "https://cloudinary.com/profile.jpg"
        },
        "createdAt": "2024-01-09T11:00:00Z"
      }
    ],
    "isLiked": true,
    "likeCount": 2,
    "commentCount": 1,
    "createdAt": "2024-01-09T10:30:00Z"
  }
}
```

---

## 4. Like Post

### POST `/posts/:postId/like`

Like or unlike a post.

**Authentication:** Required (JWT)

**Path Parameters:**
```
postId: ObjectId - Post ID to like
```

**Request Body:** (empty)
```json
{}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Post liked successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439020",
    "likes": [
      "507f1f77bcf86cd799439011",
      "507f1f77bcf86cd799439012",
      "507f1f77bcf86cd799439013"
    ],
    "likeCount": 3,
    "isLiked": true
  }
}
```

**When Unlike (already liked):**
```json
{
  "success": true,
  "message": "Post unliked successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439020",
    "likes": [
      "507f1f77bcf86cd799439012",
      "507f1f77bcf86cd799439013"
    ],
    "likeCount": 2,
    "isLiked": false
  }
}
```

---

## 5. Delete Post

### DELETE `/posts/:postId`

Delete a post (only post author can delete).

**Authentication:** Required (JWT)

**Path Parameters:**
```
postId: ObjectId - Post ID to delete
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Post deleted successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439020",
    "deletedAt": "2024-01-09T16:30:00Z"
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "You can only delete your own posts",
  "error": "FORBIDDEN"
}
```

---

## 6. Bookmark Post

### POST `/posts/:postId/bookmark`

Add or remove post from bookmarks.

**Authentication:** Required (JWT)

**Success Response (200 OK - Bookmarked):**
```json
{
  "success": true,
  "message": "Post bookmarked successfully",
  "data": {
    "bookmarks": [
      "607f1f77bcf86cd799439020",
      "607f1f77bcf86cd799439021",
      "607f1f77bcf86cd799439022"
    ],
    "isBookmarked": true
  }
}
```

**Success Response (200 OK - Unbookmarked):**
```json
{
  "success": true,
  "message": "Post removed from bookmarks",
  "data": {
    "bookmarks": [
      "607f1f77bcf86cd799439021",
      "607f1f77bcf86cd799439022"
    ],
    "isBookmarked": false
  }
}
```

---

## 7. Get User Posts

### GET `/posts/user/:userId`

Get all posts from a specific user.

**Authentication:** Optional

**Query Parameters:**
```
page: number (default: 1)
limit: number (default: 10)
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "607f1f77bcf86cd799439020",
      "caption": "Beautiful sunset",
      "image": "https://res.cloudinary.com/...",
      "author": "507f1f77bcf86cd799439012",
      "likes": ["507f1f77bcf86cd799439011"],
      "likeCount": 1,
      "commentCount": 2,
      "createdAt": "2024-01-09T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalPosts": 15
  }
}
```

---

# COMMENT ENDPOINTS

## 1. Add Comment

### POST `/posts/:postId/comments`

Add a comment to a post.

**Authentication:** Required (JWT)

**Path Parameters:**
```
postId: ObjectId - Post ID to comment on
```

**Request Body:**
```json
{
  "text": "Amazing photo! The colors are stunning 😍"
}
```

**Validation:**
- `text`: Required, 1-500 characters

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Comment added successfully",
  "data": {
    "_id": "707f1f77bcf86cd799439050",
    "text": "Amazing photo! The colors are stunning 😍",
    "author": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "profilePicture": "https://cloudinary.com/profile.jpg"
    },
    "post": "607f1f77bcf86cd799439020",
    "createdAt": "2024-01-09T11:15:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Comment text cannot be empty",
  "error": "INVALID_INPUT"
}
```

---

## 2. Get Post Comments

### GET `/posts/:postId/comments`

Get all comments on a post.

**Authentication:** Optional

**Path Parameters:**
```
postId: ObjectId - Post ID
```

**Query Parameters:**
```
page: number (default: 1)
limit: number (default: 10)
sortBy: 'recent' | 'popular' (default: 'recent')
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "707f1f77bcf86cd799439050",
      "text": "Amazing photo! The colors are stunning 😍",
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "john_doe",
        "profilePicture": "https://cloudinary.com/profile.jpg"
      },
      "createdAt": "2024-01-09T11:15:00Z",
      "updatedAt": "2024-01-09T11:15:00Z"
    },
    {
      "_id": "707f1f77bcf86cd799439051",
      "text": "Where is this place? Looks gorgeous!",
      "author": {
        "_id": "507f1f77bcf86cd799439012",
        "username": "jane_smith",
        "profilePicture": "https://cloudinary.com/jane.jpg"
      },
      "createdAt": "2024-01-09T11:20:00Z",
      "updatedAt": "2024-01-09T11:20:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalComments": 2,
    "totalPages": 1
  }
}
```

---

## 3. Delete Comment

### DELETE `/posts/:postId/comments/:commentId`

Delete a comment (only comment author can delete).

**Authentication:** Required (JWT)

**Path Parameters:**
```
postId: ObjectId - Post ID
commentId: ObjectId - Comment ID to delete
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Comment deleted successfully",
  "data": {
    "_id": "707f1f77bcf86cd799439050",
    "deletedAt": "2024-01-09T16:45:00Z"
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "You can only delete your own comments",
  "error": "FORBIDDEN"
}
```

---

# MESSAGE ENDPOINTS

## 1. Send Message

### POST `/messages/send/:receiverId`

Send a direct message to another user.

**Authentication:** Required (JWT)

**Path Parameters:**
```
receiverId: ObjectId - Recipient user ID
```

**Request Body:**
```json
{
  "message": "Hey! How are you doing?"
}
```

**Validation:**
- `message`: Required, 1-1000 characters

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "_id": "807f1f77bcf86cd799439060",
    "senderId": "507f1f77bcf86cd799439011",
    "receiverId": "507f1f77bcf86cd799439012",
    "message": "Hey! How are you doing?",
    "read": false,
    "createdAt": "2024-01-09T14:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Cannot send message to yourself",
  "error": "INVALID_ACTION"
}
```

---

## 2. Get Conversation

### GET `/messages/:userId`

Get all messages in a conversation with a specific user.

**Authentication:** Required (JWT)

**Path Parameters:**
```
userId: ObjectId - The other user in conversation
```

**Query Parameters:**
```
page: number (default: 1)
limit: number (default: 20, max: 50)
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "conversationId": "907f1f77bcf86cd799439070",
    "participants": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "username": "john_doe",
        "profilePicture": "https://cloudinary.com/profile.jpg",
        "online": true
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "username": "jane_smith",
        "profilePicture": "https://cloudinary.com/jane.jpg",
        "online": false
      }
    ],
    "messages": [
      {
        "_id": "807f1f77bcf86cd799439060",
        "senderId": "507f1f77bcf86cd799439011",
        "receiverId": "507f1f77bcf86cd799439012",
        "message": "Hey! How are you?",
        "read": true,
        "createdAt": "2024-01-09T10:00:00Z"
      },
      {
        "_id": "807f1f77bcf86cd799439061",
        "senderId": "507f1f77bcf86cd799439012",
        "receiverId": "507f1f77bcf86cd799439011",
        "message": "I'm doing great! You?",
        "read": true,
        "createdAt": "2024-01-09T10:05:00Z"
      },
      {
        "_id": "807f1f77bcf86cd799439062",
        "senderId": "507f1f77bcf86cd799439011",
        "receiverId": "507f1f77bcf86cd799439012",
        "message": "Same! Wanna grab coffee?",
        "read": false,
        "createdAt": "2024-01-09T14:30:00Z"
      }
    ]
  },
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalMessages": 3
  }
}
```

---

## 3. Get All Conversations

### GET `/messages`

Get list of all conversations for current user.

**Authentication:** Required (JWT)

**Query Parameters:**
```
page: number (default: 1)
limit: number (default: 10)
sortBy: 'recent' | 'unread' (default: 'recent')
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "conversationId": "907f1f77bcf86cd799439070",
      "participant": {
        "_id": "507f1f77bcf86cd799439012",
        "username": "jane_smith",
        "profilePicture": "https://cloudinary.com/jane.jpg",
        "online": true
      },
      "lastMessage": {
        "senderId": "507f1f77bcf86cd799439011",
        "message": "Same! Wanna grab coffee?",
        "createdAt": "2024-01-09T14:30:00Z"
      },
      "unreadCount": 1,
      "updatedAt": "2024-01-09T14:30:00Z"
    },
    {
      "conversationId": "907f1f77bcf86cd799439071",
      "participant": {
        "_id": "507f1f77bcf86cd799439013",
        "username": "tech_guru",
        "profilePicture": "https://cloudinary.com/tech.jpg",
        "online": false
      },
      "lastMessage": {
        "senderId": "507f1f77bcf86cd799439013",
        "message": "Thanks for the recommendation!",
        "createdAt": "2024-01-09T12:15:00Z"
      },
      "unreadCount": 0,
      "updatedAt": "2024-01-09T12:15:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalConversations": 2
  }
}
```

---

## 4. Mark Messages as Read

### PUT `/messages/:userId/read`

Mark all messages from a user as read.

**Authentication:** Required (JWT)

**Path Parameters:**
```
userId: ObjectId - User who sent the messages
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Messages marked as read",
  "data": {
    "readCount": 3,
    "conversationId": "907f1f77bcf86cd799439070"
  }
}
```

---

## 5. Delete Message

### DELETE `/messages/:messageId`

Delete a sent message.

**Authentication:** Required (JWT)

**Path Parameters:**
```
messageId: ObjectId - Message ID to delete
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Message deleted successfully",
  "data": {
    "_id": "807f1f77bcf86cd799439060"
  }
}
```

---

# ERROR HANDLING

## Standard Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Human-readable error message",
  "error": "ERROR_CODE",
  "statusCode": 400,
  "details": {
    "field": "Additional error details if applicable"
  }
}
```

## HTTP Status Codes

| Status | Meaning | Example |
|--------|---------|---------|
| **200** | OK | Request successful |
| **201** | Created | Resource created successfully |
| **400** | Bad Request | Invalid input/validation error |
| **401** | Unauthorized | Missing/invalid authentication token |
| **403** | Forbidden | Authenticated but not authorized |
| **404** | Not Found | Resource doesn't exist |
| **409** | Conflict | Duplicate entry (email, username) |
| **500** | Server Error | Internal server error |

## Common Error Codes

```json
{
  "VALIDATION_ERROR": "Input validation failed",
  "UNAUTHORIZED": "Missing or invalid token",
  "FORBIDDEN": "Access denied",
  "NOT_FOUND": "Resource not found",
  "DUPLICATE_EMAIL": "Email already registered",
  "DUPLICATE_USERNAME": "Username already taken",
  "INVALID_CREDENTIALS": "Wrong email or password",
  "TOKEN_EXPIRED": "JWT token has expired",
  "FILE_TOO_LARGE": "File exceeds maximum size",
  "INVALID_FILE_TYPE": "Unsupported file format",
  "DATABASE_ERROR": "Database operation failed",
  "SERVER_ERROR": "Internal server error"
}
```

---

# TESTING GUIDE

## Postman Collection Setup

### 1. Import Base Environment Variables

Create a new environment with these variables:

```json
{
  "baseUrl": "http://localhost:8000/api",
  "token": "",
  "userId": "",
  "postId": "",
  "messageId": ""
}
```

### 2. Pre-request Script (Auto-token setup)

Add this to requests that need authentication:

```javascript
// Get token from localStorage equivalent in Postman
let token = pm.environment.get("token");
if (token) {
  pm.request.headers.add({
    key: "Authorization",
    value: "Bearer " + token
  });
}
```

### 3. Post-response Script (Auto-save IDs)

For login request:

```javascript
if (pm.response.code === 200) {
  let responseJson = pm.response.json();
  pm.environment.set("token", responseJson.token);
  pm.environment.set("userId", responseJson.data._id);
}
```

For create post request:

```javascript
if (pm.response.code === 201) {
  let responseJson = pm.response.json();
  pm.environment.set("postId", responseJson.data._id);
}
```

---

## Testing Workflow Examples

### Workflow 1: User Registration & Login

**Step 1: Register User**
```
POST /users/register
Body: {
  "username": "testuser",
  "email": "test@example.com",
  "password": "Test1234!",
  "gender": "male"
}
Expected: 201 Created
```

**Step 2: Login User**
```
POST /users/login
Body: {
  "email": "test@example.com",
  "password": "Test1234!"
}
Expected: 200 OK
Save token in environment
```

**Step 3: Get Profile**
```
GET /users/{{userId}}
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

---

### Workflow 2: Create & Interact with Post

**Step 1: Create Post**
```
POST /posts
Headers:
  - Authorization: Bearer {{token}}
  - Content-Type: multipart/form-data
Body:
  - image: [select image file]
  - caption: "Beautiful sunset!"
Expected: 201 Created
Save postId in environment
```

**Step 2: Get Feed**
```
GET /posts?page=1&limit=10
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

**Step 3: Like Post**
```
POST /posts/{{postId}}/like
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

**Step 4: Add Comment**
```
POST /posts/{{postId}}/comments
Headers: Authorization: Bearer {{token}}
Body: {
  "text": "Amazing photo!"
}
Expected: 201 Created
```

**Step 5: Get Comments**
```
GET /posts/{{postId}}/comments
Expected: 200 OK
```

---

### Workflow 3: Messaging

**Step 1: Send Message**
```
POST /messages/send/{{receiverId}}
Headers: Authorization: Bearer {{token}}
Body: {
  "message": "Hey! How are you?"
}
Expected: 201 Created
```

**Step 2: Get Conversation**
```
GET /messages/{{receiverId}}
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

**Step 3: Get All Conversations**
```
GET /messages?page=1&limit=10
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

**Step 4: Mark as Read**
```
PUT /messages/{{receiverId}}/read
Headers: Authorization: Bearer {{token}}
Expected: 200 OK
```

---

## Performance Testing

### Load Testing Configuration

```
Tool: Apache JMeter / Postman Runner
Threads: 10 concurrent users
Ramp-up: 60 seconds
Duration: 5 minutes

Endpoints to test:
1. GET /posts (Feed)
2. POST /posts (Create Post)
3. GET /messages (Conversations)
4. POST /messages/send/:userId (Send Message)
5. GET /users/:userId (Profile)
```

### Expected Performance Metrics

```
Feed Request (50 posts, populated):
- p50: 100-150ms
- p95: 300-400ms
- p99: 500-600ms

Create Post (with image upload):
- p50: 1000-1500ms
- p95: 2000-2500ms
- p99: 3000-4000ms

Message Operations:
- Send Message: 50-100ms
- Get Conversation: 100-200ms
- Get All Conversations: 150-250ms
```

---

## Security Testing Checklist

- [ ] Test missing Authorization header (should return 401)
- [ ] Test invalid JWT token (should return 401)
- [ ] Test expired token (should return 401)
- [ ] Test accessing other user's data (should return 403)
- [ ] Test SQL injection in search fields
- [ ] Test XSS in caption/comment fields
- [ ] Test file upload with malicious files
- [ ] Test rate limiting (if implemented)
- [ ] Test CORS headers validation
