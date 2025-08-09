# Modern Chatbot UI

A professional, modern chatbot interface built with React 18, TypeScript, and Tailwind CSS. Features drag-and-drop file uploads, real-time messaging, and seamless backend integration.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **File Attachments**: Drag-and-drop support for images, documents, audio, and video
- **Rich Text Input**: Expandable text area with keyboard shortcuts
- **Real-time Communication**: WebSocket support for instant messaging
- **Responsive Design**: Works perfectly on desktop and mobile
- **Message Persistence**: Local storage with export functionality
- **Backend Agnostic**: Easy integration with any chatbot API

## 🛠 Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for modern styling
- **Framer Motion** for smooth animations
- **Zustand** for lightweight state management
- **TanStack Query** for efficient data fetching
- **React Dropzone** for file handling

## 📋 Prerequisites

Before running this application, ensure you have the following software installed on your system:

### Required Software

#### 1. Node.js (Version 18.0 or higher)
**Windows:**
- Download from: https://nodejs.org/
- Choose "LTS" version (recommended for most users)
- Run the installer and follow the setup wizard
- Verify installation: Open Command Prompt and run:
  ```bash
  node --version
  npm --version
  ```

**macOS:**
```bash
# Using Homebrew (recommended)
brew install node

# Or download from https://nodejs.org/
```

**Linux (Ubuntu/Debian):**
```bash
# Using NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

#### 2. Git (Optional, but recommended)
**Windows:**
- Download from: https://git-scm.com/download/win
- Run installer with default settings

**macOS:**
```bash
# Git is usually pre-installed, if not:
brew install git
```

**Linux:**
```bash
sudo apt-get install git
```

#### 3. Code Editor (Recommended)
- **Visual Studio Code**: https://code.visualstudio.com/
- **WebStorm**: https://www.jetbrains.com/webstorm/
- **Sublime Text**: https://www.sublimetext.com/

### Recommended VS Code Extensions
If using VS Code, install these extensions for the best development experience:
- ES7+ React/Redux/React-Native snippets
- TypeScript Importer
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Bracket Pair Colorizer
- GitLens

## 📦 Installation & Setup

### Step 1: Download/Clone the Project

**Option A: Download ZIP**
1. Download the project ZIP file
2. Extract to your desired location
3. Open terminal/command prompt in the extracted folder

**Option B: Clone with Git**
```bash
git clone <repository-url>
cd chatbot-ui
```

### Step 2: Install Dependencies

Open terminal in the project root directory and run:

```bash
# Install all project dependencies
npm install
```

This will install all required packages including:
- React, TypeScript, Vite
- Tailwind CSS, Framer Motion
- Zustand, TanStack Query
- React Dropzone, Lucide Icons
- And all development dependencies

### Step 3: Start Development Server

```bash
# Start the development server
npm run dev
```

You should see output similar to:
```
VITE v7.1.1  ready in 446 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 4: Open in Browser

Open your web browser and navigate to:
- **Local**: http://localhost:5173/
- **Network**: Use the network URL to access from other devices on your network

## 🚀 Available Scripts

In the project directory, you can run:

### `npm run dev`
- Starts the development server
- Enables hot-reloading (changes appear instantly)
- Opens on http://localhost:5173

### `npm run build`
- Builds the app for production
- Optimizes and minifies all files
- Creates a `dist/` folder with production files

### `npm run preview`
- Preview the production build locally
- Useful for testing before deployment

### `npm run lint`
- Runs ESLint to check for code issues
- Helps maintain code quality

### `npm run type-check`
- Runs TypeScript compiler to check for type errors
- Ensures type safety across the project

## 🔧 Development Setup

### Project Structure
```
chatbot-ui/
├── public/           # Static assets
├── src/
│   ├── components/   # React components
│   ├── store/       # State management (Zustand)
│   ├── services/    # API and storage services
│   ├── types/       # TypeScript type definitions
│   └── assets/      # Images, icons, etc.
├── package.json     # Dependencies and scripts
├── vite.config.ts   # Vite configuration
├── tailwind.config.js # Tailwind CSS config
└── tsconfig.json    # TypeScript configuration
```

### Environment Configuration (Optional)

Create a `.env.local` file in the project root for environment variables:
```bash
# API Configuration
VITE_API_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws

# Feature Flags
VITE_ENABLE_DEBUG=true
VITE_ENABLE_ANALYTICS=false
```

Use in your code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
```

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. "npm: command not found"
- **Solution**: Install Node.js (which includes npm)
- Verify with: `node --version` and `npm --version`

#### 2. "Permission denied" errors on Linux/macOS
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
# Or use nvm to manage Node.js versions
```

#### 3. Port 5173 already in use
- **Solution**: Vite will automatically try the next available port (5174, 5175, etc.)
- Or specify a different port: `npm run dev -- --port 3000`

#### 4. "Module not found" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 5. TypeScript errors
```bash
# Check for type errors
npm run type-check

# Update TypeScript
npm install typescript@latest
```

#### 6. Build errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Performance Tips

1. **Large File Uploads**: Adjust `maxFileSize` in your configuration
2. **Memory Issues**: Reduce `messageHistoryLimit` in backend config
3. **Slow Build**: Exclude unnecessary files in `.gitignore`

### Browser Compatibility

- **Minimum Requirements**:
  - Chrome 87+
  - Firefox 78+
  - Safari 14+
  - Edge 88+

### System Requirements

- **RAM**: Minimum 4GB (8GB recommended for development)
- **Storage**: 1GB free space for node_modules and build files
- **OS**: Windows 10+, macOS 10.15+, or modern Linux distribution

## 🔄 Updating the Project

### Update Dependencies
```bash
# Check for outdated packages
npm outdated

# Update all packages to latest versions
npm update

# Update specific package
npm install package-name@latest
```

### Keep Project Current
```bash
# Pull latest changes (if using Git)
git pull origin main

# Install any new dependencies
npm install
```

## ⚡ Quick Customization

### Change App Name & Labels
- **App Title**: Edit `src/components/ChatContainer.tsx` line 50
- **Welcome Message**: Edit `src/components/ChatContainer.tsx` lines 74-78
- **Input Placeholder**: Edit `src/components/MessageInput.tsx` line 223

### Connect Your Backend
1. Copy `backend-config.example.ts` to `src/config/backend.ts`
2. Update your API URL and authentication
3. Initialize in your App component

### Customize Colors
- **Avatar Colors**: Edit gradients in `src/components/ChatMessage.tsx` lines 50-52
- **Background**: Edit `src/components/ChatContainer.tsx` line 45
- **Message Spacing**: Adjust `px-24` in `src/components/ChatContainer.tsx` line 70

See the [Customization Guide](#-customization-guide) below for detailed instructions.

## 🔧 Backend Integration

### Quick Setup

1. **Copy the configuration template:**
   ```bash
   cp backend-config.example.ts src/config/backend.ts
   ```

2. **Update your configuration in `src/config/backend.ts`:**
   ```typescript
   export const initializeBackend = () => {
     const { setConfig } = useChatStore.getState();
     
     setConfig({
       apiUrl: 'https://your-backend-api.com/api',
       websocketUrl: 'wss://your-backend-api.com/ws',
       headers: {
         'Authorization': 'Bearer your-token-here',
         'X-API-Key': 'your-api-key',
       },
       maxFileSize: 10 * 1024 * 1024, // 10MB
       allowedFileTypes: ['image/*', 'application/pdf', 'text/*'],
     });
   };
   ```

3. **Initialize in your main App component:**
   ```typescript
   import { initializeBackend } from './config/backend';
   
   function App() {
     useEffect(() => {
       initializeBackend();
     }, []);
   
     return <ChatContainer />;
   }
   ```

### Environment Configuration

The template includes configurations for different environments:
- **Development**: `http://localhost:8000`
- **Staging**: Your staging server
- **Production**: Your production server

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiUrl` | string | - | REST API base URL |
| `websocketUrl` | string | - | WebSocket URL (optional) |
| `headers` | object | `{}` | HTTP headers for authentication |
| `maxFileSize` | number | `10MB` | Maximum file upload size |
| `allowedFileTypes` | string[] | `['image/*']` | Allowed MIME types |
| `enableWebSocket` | boolean | `true` | Enable real-time features |
| `messageHistoryLimit` | number | `100` | Max messages in memory |

### REST API Endpoints

Your backend should implement these endpoints:

#### 1. Send Message
```
POST /api/chat
Content-Type: multipart/form-data

Body:
- message: string (the text message)
- attachment_0: File (optional)
- attachment_1: File (optional)
- ...

Response:
{
  "message": "Bot response text",
  "attachments": [
    {
      "id": "attachment-id",
      "name": "filename.pdf",
      "type": "application/pdf",
      "size": 1024,
      "url": "https://your-cdn.com/file.pdf"
    }
  ]
}
```

#### 2. Get Chat History
```
GET /api/messages?limit=50

Response:
{
  "messages": [
    {
      "id": "msg-1",
      "content": "Hello",
      "sender": "user",
      "timestamp": "2024-01-01T12:00:00Z",
      "attachments": []
    }
  ]
}
```

#### 3. Clear History
```
DELETE /api/messages

Response: 204 No Content
```

#### 4. Health Check
```
GET /api/health

Response:
{
  "status": "ok"
}
```

#### 5. Streaming Chat (Optional - For Real-time AI Responses)
```
POST /api/chat/stream
Content-Type: application/json

Body:
{
  "message": "What is AI?",
  "attachments": []
}

Response: Server-Sent Events (SSE)
data: {"content": "AI", "type": "content"}
data: {"content": " stands", "type": "content"}
data: {"content": " for", "type": "content"}
data: {"content": " Artificial", "type": "content"}
data: {"content": " Intelligence", "type": "content"}
data: {"type": "done"}
```

### WebSocket Integration (Optional)

For real-time features, implement WebSocket support:

#### Connection
```javascript
// Client connects to: wss://your-backend.com/ws

// Authentication (optional)
ws.send(JSON.stringify({
  type: 'auth',
  token: 'your-jwt-token'
}));
```

#### Message Types

**Incoming Messages (Server → Client):**
```javascript
{
  "type": "message",
  "data": {
    "id": "msg-1",
    "content": "Bot response",
    "sender": "bot",
    "timestamp": "2024-01-01T12:00:00Z",
    "attachments": []
  }
}

{
  "type": "typing",
  "data": { "isTyping": true }
}

{
  "type": "error",
  "data": { "message": "Error description" }
}
```

**Outgoing Messages (Client → Server):**
```javascript
{
  "type": "message",
  "data": {
    "content": "User message",
    "attachments": [/* attachment metadata */]
  }
}
```

## 🔌 Backend Examples

### Node.js + Express Example

```javascript
const express = require('express');
const multer = require('multer');
const WebSocket = require('ws');

const app = express();
const upload = multer({ dest: 'uploads/' });

// Chat endpoint
app.post('/api/chat', upload.array('attachments'), async (req, res) => {
  const { message } = req.body;
  const attachments = req.files || [];
  
  // Process message with your AI/chatbot logic
  const botResponse = await processChatMessage(message, attachments);
  
  res.json({
    message: botResponse.text,
    attachments: botResponse.attachments || []
  });
});

// WebSocket server
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  ws.on('message', async (data) => {
    const { type, data: messageData } = JSON.parse(data);
    
    if (type === 'message') {
      const response = await processChatMessage(messageData.content);
      
      ws.send(JSON.stringify({
        type: 'message',
        data: {
          id: generateId(),
          content: response.text,
          sender: 'bot',
          timestamp: new Date().toISOString(),
          attachments: response.attachments || []
        }
      }));
    }
  });
});
```

### Python + FastAPI Example

```python
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.websockets import WebSocket
import json

app = FastAPI()

@app.post("/api/chat")
async def chat(
    message: str = Form(...),
    attachments: list[UploadFile] = File(default=[])
):
    # Process message with your AI/chatbot logic
    bot_response = await process_chat_message(message, attachments)
    
    return {
        "message": bot_response.text,
        "attachments": bot_response.attachments or []
    }

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    async for data in websocket.iter_text():
        message = json.loads(data)
        
        if message["type"] == "message":
            response = await process_chat_message(message["data"]["content"])
            
            await websocket.send_text(json.dumps({
                "type": "message",
                "data": {
                    "id": generate_id(),
                    "content": response.text,
                    "sender": "bot",
                    "timestamp": datetime.now().isoformat(),
                    "attachments": response.attachments or []
                }
            }))
```

## 🌊 Streaming API Integration

### Enable Streaming Support

The UI is **architecturally ready** for streaming responses. Follow these steps to enable real-time AI responses:

#### Frontend Changes Required

1. **Update your chat store** (`src/store/chatStore.ts`):

```typescript
// Add streaming support to your store
sendStreamingMessage: async (content, attachments = []) => {
  const { addMessage, updateMessage, config, setTyping } = get();
  
  // Add user message
  addMessage({
    content,
    attachments,
    sender: 'user',
    status: 'sent',
  });

  // Create placeholder bot message for streaming
  const botMessageId = crypto.randomUUID();
  addMessage({
    id: botMessageId,
    content: '',
    attachments: [],
    sender: 'bot',
    status: 'streaming',
    timestamp: new Date(),
  });

  setTyping(true);

  try {
    const response = await fetch(`${config.apiUrl}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
      body: JSON.stringify({ 
        message: content,
        attachments: attachments.map(att => ({
          name: att.name,
          type: att.type,
          size: att.size
        }))
      }),
    });

    if (!response.body) {
      throw new Error('Streaming not supported');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let accumulatedContent = '';

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          
          if (data === '[DONE]') {
            updateMessage(botMessageId, { status: 'sent' });
            return;
          }
          
          if (data) {
            try {
              const parsed = JSON.parse(data);
              
              if (parsed.type === 'content' && parsed.content) {
                accumulatedContent += parsed.content;
                
                // Update message incrementally
                updateMessage(botMessageId, {
                  content: accumulatedContent,
                  status: 'streaming',
                });
              } else if (parsed.type === 'done') {
                updateMessage(botMessageId, { status: 'sent' });
                return;
              }
            } catch (e) {
              console.error('Error parsing SSE data:', e);
            }
          }
        }
      }
    }

    updateMessage(botMessageId, { status: 'sent' });
    
  } catch (error) {
    console.error('Streaming error:', error);
    updateMessage(botMessageId, {
      content: 'Sorry, there was an error processing your message.',
      status: 'error',
    });
  } finally {
    setTyping(false);
  }
},
```

2. **Update MessageInput component** (`src/components/MessageInput.tsx`):

Find the `handleSubmit` function and replace the `sendMessage` call:

```typescript
// Replace this line:
await sendMessage(message.trim(), attachments);

// With this line:
await sendStreamingMessage(message.trim(), attachments);
```

3. **Add streaming status indicator** (`src/components/ChatMessage.tsx`):

Add this after the message content:

```typescript
{/* Streaming indicator */}
{message.status === 'streaming' && (
  <div className="mt-2 flex items-center gap-2">
    <div className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-1 h-1 rounded-full animate-bounce"
          style={{ 
            backgroundColor: 'rgba(255,255,255,0.6)',
            animationDelay: `${i * 0.15}s`,
            animationDuration: '1s'
          }}
        />
      ))}
    </div>
    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
      AI is typing...
    </span>
  </div>
)}
```

### Backend Implementation Options

#### Option 1: FastAPI with Server-Sent Events (Recommended)

```python
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import asyncio
from typing import List, Optional

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    attachments: List[dict] = []

class ChatResponse(BaseModel):
    message: str
    attachments: List[dict] = []

# Your AI/LLM integration here
async def get_ai_response_stream(message: str):
    """
    Replace this with your actual AI/LLM integration
    This is just a demo that simulates streaming
    """
    # Example: OpenAI GPT, Anthropic Claude, local LLM, etc.
    response_text = f"This is a streaming response to: {message}"
    
    # Simulate word-by-word streaming
    words = response_text.split()
    for word in words:
        yield word + " "
        await asyncio.sleep(0.1)  # Simulate processing time

@app.post("/api/chat/stream")
async def stream_chat(request: ChatRequest):
    """Streaming chat endpoint using Server-Sent Events"""
    
    async def generate():
        try:
            async for chunk in get_ai_response_stream(request.message):
                # Send each chunk as SSE data
                data = {
                    "content": chunk,
                    "type": "content"
                }
                yield f"data: {json.dumps(data)}\n\n"
                
            # Send completion signal
            yield f"data: {json.dumps({'type': 'done'})}\n\n"
            
        except Exception as e:
            # Send error
            error_data = {
                "type": "error",
                "message": str(e)
            }
            yield f"data: {json.dumps(error_data)}\n\n"
    
    return StreamingResponse(
        generate(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
        }
    )

# Standard non-streaming endpoint (for backwards compatibility)
@app.post("/api/chat")
async def chat(request: ChatRequest):
    """Standard chat endpoint (non-streaming)"""
    try:
        # Collect full response
        full_response = ""
        async for chunk in get_ai_response_stream(request.message):
            full_response += chunk
            
        return ChatResponse(
            message=full_response.strip(),
            attachments=[]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

#### Option 2: Node.js + Express with SSE

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Your AI integration function
async function* getAIResponseStream(message) {
  // Replace with your AI/LLM integration
  const response = `This is a streaming response to: ${message}`;
  const words = response.split(' ');
  
  for (const word of words) {
    yield word + ' ';
    await new Promise(resolve => setTimeout(resolve, 100));
  }
}

app.post('/api/chat/stream', async (req, res) => {
  const { message } = req.body;

  // Set SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  });

  try {
    for await (const chunk of getAIResponseStream(message)) {
      const data = JSON.stringify({
        content: chunk,
        type: 'content'
      });
      res.write(`data: ${data}\n\n`);
    }

    // Send completion
    res.write(`data: ${JSON.stringify({type: 'done'})}\n\n`);
    res.end();
    
  } catch (error) {
    const errorData = JSON.stringify({
      type: 'error',
      message: error.message
    });
    res.write(`data: ${errorData}\n\n`);
    res.end();
  }
});

app.listen(8000, () => {
  console.log('Server running on port 8000');
});
```

### WebSocket Streaming (Alternative Approach)

Update your WebSocket handler to support streaming:

```typescript
// Frontend: Update WebSocket message handler
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  switch (data.type) {
    case 'stream_start':
      addMessage({
        id: data.messageId,
        content: '',
        sender: 'bot',
        status: 'streaming',
        timestamp: new Date(),
        attachments: [],
      });
      break;
      
    case 'stream_content':
      updateMessage(data.messageId, (prev) => ({
        content: prev.content + data.content,
        status: 'streaming',
      }));
      break;
      
    case 'stream_end':
      updateMessage(data.messageId, { status: 'sent' });
      setTyping(false);
      break;
      
    case 'stream_error':
      updateMessage(data.messageId, {
        content: 'Error occurred during streaming.',
        status: 'error'
      });
      setTyping(false);
      break;
  }
};
```

Backend WebSocket implementation:

```python
# FastAPI WebSocket streaming
from fastapi import WebSocket
import json
import uuid

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    try:
        while True:
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            if message_data["type"] == "message":
                message_id = str(uuid.uuid4())
                user_message = message_data["data"]["content"]
                
                # Send stream start
                await websocket.send_text(json.dumps({
                    "type": "stream_start",
                    "messageId": message_id
                }))
                
                try:
                    # Stream the response
                    async for chunk in get_ai_response_stream(user_message):
                        await websocket.send_text(json.dumps({
                            "type": "stream_content",
                            "messageId": message_id,
                            "content": chunk
                        }))
                    
                    # Send completion
                    await websocket.send_text(json.dumps({
                        "type": "stream_end",
                        "messageId": message_id
                    }))
                    
                except Exception as e:
                    await websocket.send_text(json.dumps({
                        "type": "stream_error",
                        "messageId": message_id,
                        "error": str(e)
                    }))
                    
    except Exception as e:
        print(f"WebSocket error: {e}")
```

## 🚀 FastAPI Integration Guide

### Complete FastAPI Backend Integration

If you want to integrate this UI with a FastAPI backend project, follow these detailed steps:

#### Step 1: Project Structure Setup

```
your-fastapi-project/
├── backend/
│   ├── main.py          # FastAPI app
│   ├── requirements.txt # Python dependencies
│   └── models/          # Data models
└── frontend/
    └── chatbot-ui/      # This React project
```

#### Step 2: FastAPI Dependencies

Create `backend/requirements.txt`:

```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
python-multipart==0.0.6
aiofiles==23.2.1
pydantic==2.5.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-dotenv==1.0.0
websockets==12.0
openai==1.3.0  # If using OpenAI
anthropic==0.5.0  # If using Claude
```

#### Step 3: Complete FastAPI Backend (`backend/main.py`)

```python
from fastapi import FastAPI, HTTPException, Depends, File, UploadFile, Form
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import json
import asyncio
import uuid
import os
from typing import List, Optional
import aiofiles

app = FastAPI(title="ChatBot API", version="1.0.0")

# CORS Configuration - Update with your frontend URL
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # Alternative React port
        "http://127.0.0.1:5173", 
        # Add your production domain here
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Serve static files (React build) - for production
# Uncomment when you build React for production
# app.mount("/static", StaticFiles(directory="../frontend/chatbot-ui/dist"), name="static")

# Data Models
class ChatRequest(BaseModel):
    message: str
    attachments: List[dict] = []

class ChatResponse(BaseModel):
    message: str
    attachments: List[dict] = []

class MessageModel(BaseModel):
    id: str
    content: str
    sender: str  # 'user' or 'bot'
    timestamp: str
    attachments: List[dict] = []
    status: str = 'sent'

# In-memory storage (replace with database in production)
messages_storage: List[MessageModel] = []

# Configuration
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Your AI/LLM Integration Function
async def get_ai_response_stream(message: str, attachments: List[dict] = []):
    """
    Replace this with your actual AI integration:
    - OpenAI GPT: openai.ChatCompletion.create(stream=True, ...)
    - Anthropic Claude: anthropic.messages.create(stream=True, ...)  
    - Local LLM: ollama, llama.cpp, etc.
    - Hugging Face: transformers pipeline with streaming
    """
    
    # Demo streaming response (replace with real AI)
    if "hello" in message.lower():
        response = "Hello! I'm an AI assistant. How can I help you today?"
    elif "weather" in message.lower():
        response = "I don't have access to real-time weather data, but I can help you with other questions!"
    else:
        response = f"I understand you said: '{message}'. Let me help you with that request."
    
    # Simulate streaming word by word
    words = response.split()
    for word in words:
        yield word + " "
        await asyncio.sleep(0.05)  # Adjust speed as needed

# API Endpoints

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "message": "FastAPI ChatBot API is running"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_standard(request: ChatRequest):
    """Standard non-streaming chat endpoint"""
    try:
        # Store user message
        user_msg = MessageModel(
            id=str(uuid.uuid4()),
            content=request.message,
            sender="user",
            timestamp=str(uuid.uuid4()),  # Use proper timestamp in production
            attachments=request.attachments
        )
        messages_storage.append(user_msg)
        
        # Get AI response (non-streaming)
        full_response = ""
        async for chunk in get_ai_response_stream(request.message, request.attachments):
            full_response += chunk
        
        # Store bot response
        bot_msg = MessageModel(
            id=str(uuid.uuid4()),
            content=full_response.strip(),
            sender="bot",
            timestamp=str(uuid.uuid4()),
            attachments=[]
        )
        messages_storage.append(bot_msg)
        
        return ChatResponse(
            message=full_response.strip(),
            attachments=[]
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

@app.post("/api/chat/stream")
async def chat_stream(request: ChatRequest):
    """Streaming chat endpoint using Server-Sent Events"""
    
    # Store user message
    user_msg = MessageModel(
        id=str(uuid.uuid4()),
        content=request.message,
        sender="user",
        timestamp=str(uuid.uuid4()),
        attachments=request.attachments
    )
    messages_storage.append(user_msg)
    
    async def generate():
        bot_message_id = str(uuid.uuid4())
        full_response = ""
        
        try:
            # Stream the AI response
            async for chunk in get_ai_response_stream(request.message, request.attachments):
                full_response += chunk
                
                # Send chunk to frontend
                data = {
                    "content": chunk,
                    "type": "content",
                    "messageId": bot_message_id
                }
                yield f"data: {json.dumps(data)}\n\n"
            
            # Store complete bot response
            bot_msg = MessageModel(
                id=bot_message_id,
                content=full_response.strip(),
                sender="bot",
                timestamp=str(uuid.uuid4()),
                attachments=[]
            )
            messages_storage.append(bot_msg)
            
            # Send completion signal
            yield f"data: {json.dumps({'type': 'done', 'messageId': bot_message_id})}\n\n"
            
        except Exception as e:
            # Send error
            error_data = {
                "type": "error",
                "message": str(e),
                "messageId": bot_message_id
            }
            yield f"data: {json.dumps(error_data)}\n\n"
    
    return StreamingResponse(
        generate(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
        }
    )

@app.post("/api/chat/upload")
async def chat_with_files(
    message: str = Form(...),
    files: List[UploadFile] = File(default=[])
):
    """Chat endpoint with file upload support"""
    
    attachments = []
    
    # Process uploaded files
    for file in files:
        if file.size > 10 * 1024 * 1024:  # 10MB limit
            raise HTTPException(status_code=413, detail=f"File {file.filename} is too large")
        
        # Save file
        file_path = f"{UPLOAD_DIR}/{uuid.uuid4()}_{file.filename}"
        async with aiofiles.open(file_path, 'wb') as f:
            content = await file.read()
            await f.write(content)
        
        attachments.append({
            "id": str(uuid.uuid4()),
            "name": file.filename,
            "type": file.content_type,
            "size": file.size,
            "url": f"/uploads/{os.path.basename(file_path)}"
        })
    
    # Process with streaming
    request = ChatRequest(message=message, attachments=attachments)
    return await chat_stream(request)

@app.get("/api/messages")
async def get_messages(limit: int = 50, offset: int = 0):
    """Get chat history"""
    try:
        # Apply pagination
        paginated_messages = messages_storage[offset:offset + limit]
        
        return {
            "messages": [msg.dict() for msg in paginated_messages],
            "total": len(messages_storage)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/messages")
async def clear_messages():
    """Clear chat history"""
    global messages_storage
    messages_storage = []
    return {"message": "Chat history cleared"}

# WebSocket endpoint (optional)
@app.websocket("/ws")
async def websocket_endpoint(websocket):
    await websocket.accept()
    
    try:
        while True:
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            if message_data.get("type") == "message":
                message_content = message_data["data"]["content"]
                message_id = str(uuid.uuid4())
                
                # Send stream start
                await websocket.send_text(json.dumps({
                    "type": "stream_start",
                    "messageId": message_id
                }))
                
                try:
                    # Stream AI response
                    async for chunk in get_ai_response_stream(message_content):
                        await websocket.send_text(json.dumps({
                            "type": "stream_content",
                            "messageId": message_id,
                            "content": chunk
                        }))
                    
                    # Send completion
                    await websocket.send_text(json.dumps({
                        "type": "stream_end",
                        "messageId": message_id
                    }))
                    
                except Exception as e:
                    await websocket.send_text(json.dumps({
                        "type": "stream_error",
                        "messageId": message_id,
                        "error": str(e)
                    }))
                    
    except Exception as e:
        print(f"WebSocket error: {e}")

# Serve uploaded files
@app.get("/uploads/{filename}")
async def serve_upload(filename: str):
    file_path = f"{UPLOAD_DIR}/{filename}"
    if os.path.exists(file_path):
        return FileResponse(file_path)
    raise HTTPException(status_code=404, detail="File not found")

# Production: Serve React app (uncomment for production)
# @app.get("/{path:path}")
# async def serve_react_app(path: str):
#     return FileResponse('../frontend/chatbot-ui/dist/index.html')

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app", 
        host="0.0.0.0", 
        port=8000, 
        reload=True,  # Remove in production
        log_level="info"
    )
```

#### Step 4: Frontend Configuration

Update your `src/config/backend.ts`:

```typescript
import { useChatStore } from '../store/chatStore';

export const initializeBackend = () => {
  const { setConfig } = useChatStore.getState();
  
  setConfig({
    // FastAPI backend URLs
    apiUrl: 'http://localhost:8000/api',
    websocketUrl: 'ws://localhost:8000/ws',
    
    // Headers for authentication (add your auth logic)
    headers: {
      'Content-Type': 'application/json',
      // 'Authorization': 'Bearer your-jwt-token', // Add if using auth
    },
    
    // File upload settings
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: [
      'image/*',
      'application/pdf',
      'text/plain',
      'text/markdown',
      'application/json',
    ],
    
    // Feature flags
    enableWebSocket: false,  // Set to true to use WebSocket instead of SSE
    enableFileUploads: true,
  });
};
```

#### Step 5: Running the Full Stack

1. **Start FastAPI Backend:**
```bash
cd backend
pip install -r requirements.txt
python main.py
# Backend runs on http://localhost:8000
```

2. **Start React Frontend:**
```bash
cd frontend/chatbot-ui
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

3. **Test the Integration:**
   - Open http://localhost:5173
   - Send a message
   - Watch it stream in real-time!

#### Step 6: Production Deployment

1. **Build React for Production:**
```bash
cd frontend/chatbot-ui
npm run build
# Creates dist/ folder
```

2. **Update FastAPI to serve React:**
```python
# Uncomment these lines in main.py:
app.mount("/static", StaticFiles(directory="../frontend/chatbot-ui/dist"), name="static")

@app.get("/{path:path}")
async def serve_react_app(path: str):
    return FileResponse('../frontend/chatbot-ui/dist/index.html')
```

3. **Deploy to production server with both frontend and backend**

### AI Integration Examples

#### OpenAI Integration:
```python
import openai

async def get_ai_response_stream(message: str, attachments: List[dict] = []):
    client = openai.AsyncOpenAI(api_key="your-openai-key")
    
    stream = await client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": message}],
        stream=True
    )
    
    async for chunk in stream:
        if chunk.choices[0].delta.content:
            yield chunk.choices[0].delta.content
```

#### Anthropic Claude Integration:
```python
import anthropic

async def get_ai_response_stream(message: str, attachments: List[dict] = []):
    client = anthropic.AsyncAnthropic(api_key="your-claude-key")
    
    async with client.messages.stream(
        model="claude-3-sonnet-20240229",
        max_tokens=1000,
        messages=[{"role": "user", "content": message}]
    ) as stream:
        async for text in stream.text_stream:
            yield text
```

This gives you a **complete, production-ready FastAPI + React chatbot** with streaming support! 🚀

## 🎨 Customization Guide

### Changing Headers and Labels

You can easily customize the interface text by modifying these files:

#### 1. Main App Title
**File:** `src/components/ChatContainer.tsx` (Line 50)
```typescript
<h1 className="text-lg font-medium" style={{ color: '#ffffff' }}>
  AI Assistant  {/* Change this to your app name */}
</h1>
```

#### 2. Welcome Message
**File:** `src/components/ChatContainer.tsx` (Lines 74-78)
```typescript
<h2 className="text-4xl font-bold mb-4" style={{ color: '#ffffff' }}>
  AI Assistant  {/* Change this to your welcome title */}
</h2>
<p className="text-lg mb-12" style={{ color: '#a0a0a0' }}>
  How can I help you today?  {/* Change this to your subtitle */}
</p>
```

#### 3. Input Placeholder
**File:** `src/components/MessageInput.tsx` (Line 223)
```typescript
placeholder="Message"  {/* Change this to your preferred placeholder */}
```

#### 4. File Upload Messages
**File:** `src/components/MessageInput.tsx` (Line 44)
```typescript
alert(`File ${file.name} is too large. Maximum size is ${(config.maxFileSize || 10 * 1024 * 1024) / 1024 / 1024}MB`);
// Customize this error message
```

### Styling Customization

#### 1. Color Scheme
**File:** `src/components/ChatMessage.tsx` - Avatar gradients (Lines 50-52)
```typescript
background: isUser 
  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'  // User avatar gradient
  : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'  // Bot avatar gradient
```

**File:** `src/components/ChatContainer.tsx` - Background gradient (Line 45)
```typescript
style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)' }}
// Change this to your preferred background
```

#### 2. Avatar Sizes
**File:** `src/components/ChatMessage.tsx` (Line 48)
```typescript
className="flex-shrink-0 w-8 h-8 rounded-full"  // Change w-8 h-8 to your preferred size
```

#### 3. Message Spacing
**File:** `src/components/ChatContainer.tsx` (Line 70)
```typescript
className="flex-1 overflow-y-auto px-24"  // Change px-24 for different side margins
```

**File:** `src/components/ChatContainer.tsx` (Line 83)
```typescript
className="max-w-3xl mx-auto py-12"  // Change max-w-3xl for different content width
```

#### 4. Typography
**File:** `src/components/ChatMessage.tsx` (Line 68)
```typescript
className="text-base leading-7 whitespace-pre-wrap font-normal"
// Adjust text-base, leading-7, font-normal for different text styling
```

### File Upload Configuration

**File:** `src/store/chatStore.ts` - Update default configuration
```typescript
setConfig({
  allowedFileTypes: [
    'image/*',           // All images
    'application/pdf',   // PDF files
    'text/plain',        // Text files
    'application/json',  // JSON files
    'audio/*',           // Audio files
    'video/*',           // Video files
    // Add more MIME types as needed
  ],
  maxFileSize: 10 * 1024 * 1024, // 10MB - adjust as needed
});
```

### Brand Integration

#### 1. Logo/Icon Integration
To add a logo instead of the gradient avatars:

**File:** `src/components/ChatMessage.tsx` (Lines 47-55)
```typescript
{/* Replace gradient div with logo */}
<img 
  src={isUser ? "/path/to/user-logo.png" : "/path/to/bot-logo.png"} 
  alt={isUser ? "User" : "Bot"}
  className="flex-shrink-0 w-8 h-8 rounded-full object-cover"
/>
```

#### 2. Custom Favicon
Replace `public/vite.svg` with your favicon and update `index.html`:
```html
<link rel="icon" type="image/svg+xml" href="/your-favicon.svg" />
```

### Theme Variants

#### Dark Mode Toggle (Optional Enhancement)
Add this to `src/components/ChatContainer.tsx` settings button:
```typescript
const [isDark, setIsDark] = useState(true);
// Implement theme switching logic
```

### Animation Customization

**File:** `src/components/ChatMessage.tsx` (Lines 40-42)
```typescript
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3 }}  // Adjust duration for different animation speed
```

## 📱 Mobile Support

The interface is fully responsive and includes:
- Touch-friendly drag and drop
- Optimized layouts for small screens
- Proper keyboard handling on mobile devices

## 🔒 Security Considerations

- File uploads are validated on both client and server
- File size limits are enforced
- Sanitize all user inputs on the backend
- Implement proper authentication and rate limiting
- Use HTTPS in production

## 🚀 Production Deployment

```bash
# Build for production
npm run build

# Deploy the dist/ folder to your hosting service
```

The built files are optimized and ready for deployment to any static hosting service.

## 📄 License

MIT License - feel free to use this in your projects!
