# MongoDB Database Schema Diagrams

## Complete Schema Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          USERS COLLECTION                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  _id: ObjectId (Primary Key)                                                │
│  username: String (Unique)                                                  │
│  email: String (Unique)                                                     │
│  password: String (Hashed with bcrypt)                                      │
│  profilePicture: String (Cloudinary URL)                                    │
│  bio: String (Default: empty)                                               │
│  gender: String (Enum: 'male', 'female')                                    │
│  followers: [ObjectId] → References USERS                                   │
│  following: [ObjectId] → References USERS                                   │
│  posts: [ObjectId] → References POSTS                                       │
│  bookmarks: [ObjectId] → References POSTS                                   │
│  createdAt: Date (Timestamp)                                                │
│  updatedAt: Date (Timestamp)                                                │
│                                                                               │
│  Example Document:                                                           │
│  {                                                                           │
│    "_id": ObjectId("507f1f77bcf86cd799439011"),                             │
│    "username": "john_doe",                                                  │
│    "email": "john@example.com",                                             │
│    "password": "$2b$10$...",                                                │
│    "profilePicture": "https://cloudinary.com/...",                          │
│    "bio": "Developer | Tech Enthusiast",                                    │
│    "gender": "male",                                                        │
│    "followers": [ObjectId("507f1f77bcf86cd799439012"),                      │
│                  ObjectId("507f1f77bcf86cd799439013")],                      │
│    "following": [ObjectId("507f1f77bcf86cd799439014")],                      │
│    "posts": [ObjectId("507f1f77bcf86cd799439020"),                           │
│              ObjectId("507f1f77bcf86cd799439021")],                          │
│    "bookmarks": [ObjectId("507f1f77bcf86cd799439030")],                      │
│    "createdAt": ISODate("2024-01-01T10:00:00Z"),                            │
│    "updatedAt": ISODate("2024-01-09T15:30:00Z")                             │
│  }                                                                           │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                    ┌──────────────────┼──────────────────┐
                    │                  │                  │
                    ▼                  ▼                  ▼
         ┌──────────────────┐ ┌──────────────────┐ ┌──────────────┐
         │  followers       │ │  following       │ │  posts       │
         │  (References to  │ │  (References to  │ │  (References │
         │   other users)   │ │   other users)   │ │  to posts)   │
         └──────────────────┘ └──────────────────┘ └──────────────┘
```

---

## POSTS Collection

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          POSTS COLLECTION                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  _id: ObjectId (Primary Key)                                                │
│  caption: String (Default: empty)                                           │
│  image: String (Required - Cloudinary URL)                                  │
│  author: ObjectId → References USERS (Required)                             │
│  likes: [ObjectId] → References USERS                                       │
│  comments: [ObjectId] → References COMMENTS                                 │
│  createdAt: Date (Timestamp - auto)                                         │
│  updatedAt: Date (Timestamp - auto)                                         │
│                                                                               │
│  Example Document:                                                           │
│  {                                                                           │
│    "_id": ObjectId("607f1f77bcf86cd799439020"),                             │
│    "caption": "Beautiful sunset at the beach!",                             │
│    "image": "https://cloudinary.com/posts/...",                             │
│    "author": ObjectId("507f1f77bcf86cd799439011"),                          │
│    "likes": [ObjectId("507f1f77bcf86cd799439012"),                          │
│              ObjectId("507f1f77bcf86cd799439013"),                          │
│              ObjectId("507f1f77bcf86cd799439014")],  // 3 likes              │
│    "comments": [ObjectId("707f1f77bcf86cd799439050"),                        │
│                 ObjectId("707f1f77bcf86cd799439051")],  // 2 comments       │
│    "createdAt": ISODate("2024-01-08T12:00:00Z"),                            │
│    "updatedAt": ISODate("2024-01-09T10:30:00Z")                             │
│  }                                                                           │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
         │                       │                           │
         ▼                       ▼                           ▼
   ┌──────────────────┐    ┌─────────────────┐    ┌──────────────────┐
   │   author         │    │    likes        │    │    comments      │
   │   (1 User per    │    │    (Array of    │    │    (References   │
   │    post)         │    │    user IDs)    │    │    to comments)  │
   └──────────────────┘    └─────────────────┘    └──────────────────┘
```

---

## COMMENTS Collection

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        COMMENTS COLLECTION                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  _id: ObjectId (Primary Key)                                                │
│  text: String (Required)                                                    │
│  author: ObjectId → References USERS (Required)                             │
│  post: ObjectId → References POSTS (Required)                               │
│  createdAt: Date (Timestamp - auto)                                         │
│  updatedAt: Date (Timestamp - auto)                                         │
│                                                                               │
│  Example Document:                                                           │
│  {                                                                           │
│    "_id": ObjectId("707f1f77bcf86cd799439050"),                             │
│    "text": "Amazing view! 😍",                                               │
│    "author": ObjectId("507f1f77bcf86cd799439012"),                          │
│    "post": ObjectId("607f1f77bcf86cd799439020"),                            │
│    "createdAt": ISODate("2024-01-08T13:15:00Z"),                            │
│    "updatedAt": ISODate("2024-01-08T13:15:00Z")                             │
│  }                                                                           │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
         │                    │
         ▼                    ▼
   ┌──────────────────┐ ┌─────────────────┐
   │   author         │ │     post        │
   │   (1 User per    │ │  (1 Post per    │
   │    comment)      │ │   comment)      │
   └──────────────────┘ └─────────────────┘
```

---

## MESSAGES Collection

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        MESSAGES COLLECTION                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  _id: ObjectId (Primary Key)                                                │
│  senderId: ObjectId → References USERS                                      │
│  receiverId: ObjectId → References USERS                                    │
│  message: String (Required)                                                 │
│  createdAt: Date (Timestamp - auto)                                         │
│  updatedAt: Date (Timestamp - auto)                                         │
│                                                                               │
│  Example Document:                                                           │
│  {                                                                           │
│    "_id": ObjectId("807f1f77bcf86cd799439060"),                             │
│    "senderId": ObjectId("507f1f77bcf86cd799439011"),                        │
│    "receiverId": ObjectId("507f1f77bcf86cd799439012"),                      │
│    "message": "Hey! How are you doing?",                                    │
│    "createdAt": ISODate("2024-01-09T10:15:00Z"),                            │
│    "updatedAt": ISODate("2024-01-09T10:15:00Z")                             │
│  }                                                                           │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
         │                      │
         ▼                      ▼
   ┌──────────────────┐    ┌──────────────────┐
   │   senderId       │    │   receiverId     │
   │   (User who      │    │   (User who      │
   │    sent message) │    │    receives)     │
   └──────────────────┘    └──────────────────┘
```

---

## CONVERSATIONS Collection

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CONVERSATIONS COLLECTION                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  _id: ObjectId (Primary Key)                                                │
│  participants: [ObjectId] → References USERS                                │
│  messages: [ObjectId] → References MESSAGES                                 │
│  createdAt: Date (Timestamp - auto)                                         │
│  updatedAt: Date (Timestamp - auto)                                         │
│                                                                               │
│  Example Document:                                                           │
│  {                                                                           │
│    "_id": ObjectId("907f1f77bcf86cd799439070"),                             │
│    "participants": [ObjectId("507f1f77bcf86cd799439011"),                   │
│                     ObjectId("507f1f77bcf86cd799439012")],                   │
│    "messages": [ObjectId("807f1f77bcf86cd799439060"),                        │
│                 ObjectId("807f1f77bcf86cd799439061"),                        │
│                 ObjectId("807f1f77bcf86cd799439062"),                        │
│                 ObjectId("807f1f77bcf86cd799439063")],  // 4 messages        │
│    "createdAt": ISODate("2024-01-05T08:00:00Z"),                            │
│    "updatedAt": ISODate("2024-01-09T10:15:00Z")                             │
│  }                                                                           │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
         │                       │
         ▼                       ▼
   ┌──────────────────┐    ┌─────────────────┐
   │   participants   │    │    messages     │
   │   (Array of      │    │    (Array of    │
   │    2+ user IDs)  │    │    message IDs) │
   └──────────────────┘    └─────────────────┘
```

---

## Entity Relationship Diagram (ERD)

```
                          ┌─────────────────────┐
                          │       USERS         │
                          ├─────────────────────┤
                          │ _id (PK)            │
                          │ username            │
                          │ email               │
                          │ password            │
                          │ profilePicture      │
                          │ bio                 │
                          │ gender              │
                          │ followers[] (FK)    │◄─────────┐
                          │ following[] (FK)    │◄──────┐  │
                          │ posts[] (FK)        │◄───┐  │  │
                          │ bookmarks[] (FK)    │    │  │  │
                          │ createdAt           │    │  │  │
                          │ updatedAt           │    │  │  │
                          └─────────────────────┘    │  │  │
                                                     │  │  │
                        ┌────────────────────────────┘  │  │
                        │                               │  │
                        │  (1 user creates many posts)  │  │
                        │                               │  │
                        ▼                               │  │
                   ┌──────────────┐                     │  │
                   │    POSTS     │                     │  │
                   ├──────────────┤                     │  │
                   │ _id (PK)     │                     │  │
                   │ caption      │                     │  │
                   │ image        │                     │  │
                   │ author (FK)─────────────────────────┤  │
                   │ likes[] (FK) │                     │  │
                   │ comments[]   │                     │  │
                   │ (FK)         │◄───────┐            │  │
                   │ createdAt    │        │            │  │
                   │ updatedAt    │        │            │  │
                   └──────────────┘        │            │  │
                        │                  │            │  │
    ┌───────────────────┼───────────────────┼────────┐  │  │
    │                   │                  │        │  │  │
    │  (1 post has      │  (1 post has     │        │  │  │
    │   many likes)     │   many comments) │        │  │  │
    │                   │                  │        │  │  │
    │                   ▼                  ▼        │  │  │
    │              ┌──────────────┐        │        │  │  │
    │              │  COMMENTS    │        │        │  │  │
    │              ├──────────────┤        │        │  │  │
    │              │ _id (PK)     │        │        │  │  │
    │              │ text         │        │        │  │  │
    │              │ author (FK)──────────────────────┐ │  │
    │              │ post (FK)────────────────────────┤─┘  │
    │              │ createdAt    │        │        │     │
    │              │ updatedAt    │        │        │     │
    │              └──────────────┘        │        │     │
    │                                       └────────┘     │
    │                                                      │
    │ (Users can like many posts,                         │
    │  and posts can have many likes)                     │
    │                                                      │
    └──────────────────────────────────────────────────────┘
             (in Post.likes array)

┌────────────────────────┐       ┌────────────────────────┐
│    MESSAGES            │       │    CONVERSATIONS       │
├────────────────────────┤       ├────────────────────────┤
│ _id (PK)               │       │ _id (PK)               │
│ senderId (FK) ◄────────┼───────┤ participants[] (FK)    │
│ receiverId (FK)────────┼───────┤ messages[] (FK) ◄──┐   │
│ message                │       │ createdAt          │   │
│ createdAt              │       │ updatedAt          │   │
│ updatedAt              │       └────────────────────┘   │
└────────────────────────┘             ▲                  │
                                       │                  │
                                       └──────────────────┘
  (Direct 1:1 or many:many relationship between users
   for messaging through conversations)
```

---

## Relationship Summary Table

| Collection | Reference | Type | Referenced Collection | Cardinality |
|-----------|-----------|------|----------------------|-------------|
| **Users** | followers | Array | Users | Many-to-Many |
| **Users** | following | Array | Users | Many-to-Many |
| **Users** | posts | Array | Posts | One-to-Many |
| **Users** | bookmarks | Array | Posts | Many-to-Many |
| **Posts** | author | Single | Users | Many-to-One |
| **Posts** | likes | Array | Users | Many-to-Many |
| **Posts** | comments | Array | Comments | One-to-Many |
| **Comments** | author | Single | Users | Many-to-One |
| **Comments** | post | Single | Posts | Many-to-One |
| **Messages** | senderId | Single | Users | Many-to-One |
| **Messages** | receiverId | Single | Users | Many-to-One |
| **Conversations** | participants | Array | Users | Many-to-Many |
| **Conversations** | messages | Array | Messages | One-to-Many |

---

## Index Strategy Recommendations

```
USERS Collection:
├── { username: 1 } - UNIQUE (for fast lookups by username)
├── { email: 1 } - UNIQUE (for authentication)
└── { _id: 1 } - DEFAULT (already indexed)

POSTS Collection:
├── { author: 1 } - For querying user's posts
├── { createdAt: -1 } - For feed sorting (newest first)
└── { _id: 1 } - DEFAULT

COMMENTS Collection:
├── { post: 1 } - For finding comments on a post
├── { author: 1 } - For user's comments
└── { createdAt: -1 } - For chronological ordering

MESSAGES Collection:
├── { senderId: 1 } - For sender's messages
├── { receiverId: 1 } - For recipient's messages
├── { createdAt: -1 } - For message ordering
└── { conversationId: 1 } - For conversation threads

CONVERSATIONS Collection:
├── { participants: 1 } - For finding conversations by participants
├── { createdAt: -1 } - For recent conversations
└── { updatedAt: -1 } - For active conversations
```

---

## Data Validation Rules

| Field | Type | Rules | Example |
|-------|------|-------|---------|
| **username** | String | Required, Unique, 3-30 chars | `john_doe` |
| **email** | String | Required, Unique, Valid email | `john@example.com` |
| **password** | String | Required, Hashed with bcrypt | `$2b$10$...` |
| **profilePicture** | String | Optional, Valid URL | `https://cloudinary.com/...` |
| **bio** | String | Optional, Max 150 chars | `Developer \| Tech Enthusiast` |
| **gender** | String | Enum: 'male' \| 'female' | `male` |
| **caption** | String | Optional, Max 500 chars | `Beautiful sunset!` |
| **image** | String | Required, Valid Cloudinary URL | `https://cloudinary.com/...` |
| **message** | String | Required, Max 1000 chars | `Hey! How are you?` |

---

## Query Examples

### Common Database Queries

```javascript
// Get user with all their posts populated
db.users.aggregate([
  { $match: { _id: ObjectId("507f1f77bcf86cd799439011") } },
  { $lookup: {
      from: "posts",
      localField: "posts",
      foreignField: "_id",
      as: "userPosts"
    }
  }
])

// Get all comments on a specific post with author info
db.comments.aggregate([
  { $match: { post: ObjectId("607f1f77bcf86cd799439020") } },
  { $lookup: {
      from: "users",
      localField: "author",
      foreignField: "_id",
      as: "authorInfo"
    }
  }
])

// Get all messages in a conversation with participant details
db.conversations.aggregate([
  { $match: { _id: ObjectId("907f1f77bcf86cd799439070") } },
  { $lookup: {
      from: "messages",
      localField: "messages",
      foreignField: "_id",
      as: "conversationMessages"
    }
  },
  { $lookup: {
      from: "users",
      localField: "participants",
      foreignField: "_id",
      as: "participantDetails"
    }
  }
])

// Get feed (posts from users that current user follows)
db.posts.aggregate([
  { $lookup: {
      from: "users",
      localField: "author",
      foreignField: "_id",
      as: "authorDetails"
    }
  },
  { $match: {
      "authorDetails._id": {
        $in: [/* user's following array */]
      }
    }
  },
  { $sort: { createdAt: -1 } },
  { $limit: 10 }
])

// Find mutual friends (followers that are also following back)
db.users.aggregate([
  { $match: { _id: ObjectId("507f1f77bcf86cd799439011") } },
  { $lookup: {
      from: "users",
      let: { following: "$following", followers: "$followers" },
      pipeline: [
        { $match: {
            $expr: {
              $and: [
                { $in: ["$_id", "$$following"] },
                { $in: ["$_id", "$$followers"] }
              ]
            }
          }
        }
      ],
      as: "mutualFriends"
    }
  }
])
```

---

## Scaling Considerations

### Current Architecture
- **Document Size**: Average post doc ~2-3KB
- **Collection Growth**: Depends on user base
- **Query Patterns**: Mostly by userId, postId, createdAt

### When to Denormalize
- Move `author` details into `posts` to avoid extra lookup
- Move comment count to `posts` instead of counting `comments` array
- Consider caching hot user data

### Potential Optimizations
- Implement read replicas for reporting queries
- Use MongoDB aggregation pipeline for complex queries
- Cache frequently accessed user profiles
- Archive old messages (> 1 year)
- Implement soft delete for posts/comments
