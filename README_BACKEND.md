# SEO Agent Production Backend

## 🚀 Overview

This FastAPI production backend provides REST API endpoints and WebSocket support for the SEO Content Creation & Topical Authority system. It integrates with the existing agent logic via subprocess isolation to provide a scalable, production-ready API that avoids dependency conflicts.

## 🏗️ Architecture

### Core Components

- **FastAPI Application**: Modern async web framework v2.0.0
- **Subprocess Isolation**: Wraps agent logic to avoid dependency conflicts
- **WebSocket Support**: Real-time progress updates and notifications
- **Workflow Management**: Background task processing with status tracking
- **CORS Middleware**: Full frontend integration support
- **Intelligent Fallbacks**: Mock data when agent logic is unavailable
- **Production Ready**: Robust error handling and logging

### Agent Types

1. **Calendar Agent** - Content calendar generation
2. **Content Writer Agent** - SEO-optimized content creation
3. **Topical Authority Agent** - Authority gap analysis

## 📋 Requirements

- Python 3.12+
- Virtual environment recommended
- API keys for external services (optional for mock mode)

## 🛠️ Installation

1. **Activate virtual environment**:
```bash
source .venv/bin/activate
```

2. **Install dependencies**:
```bash
uv pip install -r requirements.txt
```

3. **Verify agent.py is present**:
The backend requires `agent.py` to be in the same directory for full functionality.

4. **Set up environment variables** (optional):
```bash
# Add your API keys to .env file
GROQ_API_KEY=your_groq_key
OPENAI_API_KEY=your_openai_key
GOOGLE_API_KEY=your_google_key
SERPAPI_API_KEY=your_serpapi_key
# ... other keys
```

## 🚀 Quick Start

1. **Start the production backend server**:
```bash
python backend.py
```

2. **Access the API documentation**:
   - Swagger UI: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

3. **Health check**:
```bash
curl http://localhost:8000/health
```

## 📡 API Endpoints

### Health & Status
- `GET /` - Root endpoint with API info
- `GET /health` - Health check with system status

### Calendar Agent
- `POST /api/calendar/process-keywords` - Process and enrich keywords
- `POST /api/calendar/cluster-keywords` - Cluster keywords semantically
- `POST /api/calendar/generate` - Generate content calendar (async)

### Content Writer Agent
- `POST /api/writer/generate-content` - Generate SEO content (async)
- `POST /api/writer/analyze-serp` - Analyze SERP for keyword
- `POST /api/writer/search-videos` - Find relevant YouTube videos
- `POST /api/writer/generate-images` - Generate AI images

### Topical Authority Agent
- `POST /api/authority/generate-map` - Generate topical authority map
- `POST /api/authority/analyze-gaps` - Analyze content gaps

### Workflow Management
- `GET /api/workflow/status/{workflow_id}` - Get workflow status
- `GET /api/workflow/result/{workflow_id}` - Get workflow result
- `GET /api/workflow/list` - List recent workflows

### WebSocket
- `WS /ws/{client_id}` - Real-time updates and notifications

## 🔄 Usage Examples

### 1. Calendar Generation

```bash
# Process keywords
curl -X POST "http://localhost:8000/api/calendar/process-keywords" \
  -H "Content-Type: application/json" \
  -d '{
    "keywords": ["AI healthcare", "machine learning"],
    "input_type": "manual"
  }'

# Generate calendar
curl -X POST "http://localhost:8000/api/calendar/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "keyword_clusters": ["AI healthcare", "machine learning"],
    "business_goal": "traffic",
    "content_frequency": "weekly",
    "time_horizon": 90
  }'
```

### 2. Content Generation

```bash
curl -X POST "http://localhost:8000/api/writer/generate-content" \
  -H "Content-Type: application/json" \
  -d '{
    "content_brief": {
      "topic": "AI in Healthcare Guide",
      "primary_keyword": "AI healthcare",
      "secondary_keywords": ["medical AI", "healthcare technology"],
      "suggested_slug": "ai-healthcare-guide",
      "target_audience": "healthcare professionals",
      "tone_of_voice": "professional",
      "content_type": "guide",
      "meta_title": "AI in Healthcare: Complete Guide 2025",
      "meta_description": "Discover how AI transforms healthcare",
      "word_count": 2000
    },
    "include_media": true,
    "verify_seo": true
  }'
```

### 3. Topical Authority

```bash
curl -X POST "http://localhost:8000/api/authority/generate-map" \
  -H "Content-Type: application/json" \
  -d '{
    "seed_topic": "AI in Marketing",
    "existing_content": [],
    "depth_level": 2
  }'
```

### 4. WebSocket Connection

```javascript
const ws = new WebSocket('ws://localhost:8000/ws/client-123');

ws.onopen = function() {
    console.log('Connected to SEO Agent Backend');
};

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);
    if (data.type === 'workflow_complete') {
        console.log('Workflow completed:', data.workflow_id);
    }
};

// Subscribe to workflow updates
ws.send(JSON.stringify({
    type: 'subscribe',
    workflow_id: 'your-workflow-id'
}));
```

## 🧪 Testing

Run the comprehensive test suite:

```bash
python test_backend.py
```

Test results show:
- ✅ Health endpoints working
- ✅ Calendar agent endpoints working
- ✅ Content writer endpoints working
- ✅ Authority agent endpoints working
- ✅ WebSocket connection working
- ✅ Workflow management working

## 🔧 Configuration

### Environment Variables

```bash
# API Keys (optional for mock mode)
GROQ_API_KEY=your_groq_key
OPENAI_API_KEY=your_openai_key
GOOGLE_API_KEY=your_google_key
SERPAPI_API_KEY=your_serpapi_key
KEYWORD_EVERYWHERE_API_KEY=your_keyword_everywhere_key
YOUTUBE_API_KEY=your_youtube_key
REPLICATE_API_TOKEN=your_replicate_token

# Server Configuration
HOST=0.0.0.0
PORT=8000
RELOAD=true
```

### Production Mode Features

The backend operates in production mode with the following features:

- **Agent Integration**: Uses subprocess isolation to call real agent functions
- **Intelligent Fallbacks**: Automatically falls back to enhanced mock data if agent calls fail
- **Real API Calls**: When API keys are provided, makes actual calls to external services
- **Enhanced Error Handling**: Robust error recovery and logging
- **Full Workflow Support**: Supports the complete SEO agent workflow

### Architecture Benefits

- **Dependency Isolation**: Avoids Python package conflicts through subprocess calls
- **Scalability**: Can handle multiple concurrent workflows
- **Reliability**: Graceful fallbacks ensure the API always responds
- **Production Ready**: Comprehensive logging and monitoring

## 🔌 Frontend Integration

Use the provided JavaScript integration:

```javascript
import { SEOAgentAPI, SEOAgentWebSocket } from './frontend_integration.js';

const api = new SEOAgentAPI();
const ws = new SEOAgentWebSocket('client-123');

// Generate calendar
const response = await api.generateCalendar({
    keyword_clusters: ['AI healthcare'],
    business_goal: 'traffic',
    content_frequency: 'weekly',
    time_horizon: 90
});

console.log('Calendar workflow started:', response.workflow_id);
```

## 📊 Monitoring

### Health Monitoring

The `/health` endpoint provides:
- System status
- Active workflows count
- WebSocket connections count
- Timestamp

### Workflow Tracking

Each async operation returns a `workflow_id` that can be used to:
- Check progress: `GET /api/workflow/status/{id}`
- Get results: `GET /api/workflow/result/{id}`
- List workflows: `GET /api/workflow/list`

## 🚀 Production Deployment

### Docker Deployment

```dockerfile
FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "backend_simple:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Setup

```bash
# Production
uvicorn backend_simple:app --host 0.0.0.0 --port 8000 --workers 4

# Development
python backend_simple.py
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   lsof -ti:8000 | xargs kill -9
   ```

2. **CORS issues**:
   - Check CORS middleware configuration
   - Verify frontend origin matches allowed origins

3. **WebSocket connection fails**:
   - Ensure client_id is unique
   - Check firewall settings

4. **Workflow not progressing**:
   - Check background task execution
   - Verify workflow_id is valid

### Debug Mode

Enable detailed logging:

```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

## 🔄 Development Workflow

1. **Make changes** to backend code
2. **Server auto-reloads** (development mode)
3. **Test endpoints** using curl or test suite
4. **Check logs** for errors
5. **Update frontend** integration if needed

## 📈 Performance Notes

- Async endpoints for long-running operations
- Background task processing
- WebSocket for real-time updates
- Mock data for development speed
- Efficient workflow state management

## 🤝 Integration with HTML Frontend

The backend is designed to work seamlessly with the provided HTML frontend:

1. **CORS enabled** for browser requests
2. **JSON responses** for easy parsing
3. **WebSocket support** for real-time UI updates
4. **Workflow IDs** for tracking progress
5. **Error handling** with proper HTTP status codes

The frontend can use the provided JavaScript integration layer to communicate with all backend endpoints efficiently.

## 📝 API Response Format

All endpoints return consistent JSON responses:

```json
{
  "success": true,
  "data": {...},
  "message": "Operation completed successfully",
  "timestamp": "2025-08-14T16:54:42.914327"
}
```

Error responses:

```json
{
  "error": "Error description",
  "status_code": 400,
  "timestamp": "2025-08-14T16:54:42.914327"
}
```

---

**🎉 Your SEO Agent Backend is ready for production!**

Access the interactive API documentation at http://localhost:8000/docs to explore all available endpoints.