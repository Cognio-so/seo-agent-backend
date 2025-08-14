# SEO Agent Backend - Production Deployment Guide

## 🎯 Overview

This guide provides instructions for deploying the SEO Agent Production Backend (v2.0.0) for your team. The backend integrates with the existing agent logic while providing a robust, scalable API.

## 📋 Production Features

### ✅ What's Included

- **Full Agent Integration**: Uses subprocess isolation to run real SEO agent workflows
- **Intelligent Fallbacks**: Enhanced mock data when agent logic is unavailable  
- **WebSocket Support**: Real-time progress updates for long-running workflows
- **Comprehensive API**: All Calendar, Writer, and Authority agent endpoints
- **Production Ready**: Error handling, logging, CORS, and monitoring
- **Frontend Ready**: Direct integration with the HTML frontend

### 🔧 Architecture

- **FastAPI 2.0.0**: Modern async web framework
- **Subprocess Isolation**: Avoids Python dependency conflicts
- **Background Tasks**: Async workflow processing
- **WebSocket Notifications**: Real-time updates
- **RESTful API**: JSON responses with proper HTTP status codes

## 🚀 Quick Deployment

### Prerequisites

- Python 3.12+ 
- Virtual environment setup
- All files from the SEO AGENT directory

### Step 1: Environment Setup

```bash
# Navigate to project directory
cd /path/to/SEO AGENT

# Activate virtual environment
source .venv/bin/activate

# Install dependencies
uv pip install -r requirements.txt
```

### Step 2: Verify Files

Ensure these files are present:
- `backend.py` (Production backend)
- `agent.py` (Original SEO agent logic)
- `requirements.txt` (All dependencies)
- `.env` (API keys - optional)

### Step 3: Start Production Backend

```bash
# Start the production server
python backend.py
```

The server will start on `http://localhost:8000` with:
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health
- **WebSocket**: ws://localhost:8000/ws/{client_id}

## 🔗 API Endpoints

### Health & Status
- `GET /` - Root endpoint with system info
- `GET /health` - Health check with production status

### Calendar Agent
- `POST /api/calendar/process-keywords` - Process and enrich keywords
- `POST /api/calendar/generate` - Generate full content calendar (async)

### Content Writer Agent  
- `POST /api/writer/generate-content` - Generate SEO-optimized content (async)
- `POST /api/writer/analyze-serp` - Analyze SERP for keywords

### Topical Authority Agent
- `POST /api/authority/generate-map` - Generate comprehensive topical maps
- `POST /api/authority/analyze-gaps` - Identify content gaps

### Workflow Management
- `GET /api/workflow/status/{id}` - Check workflow progress
- `GET /api/workflow/result/{id}` - Get completed workflow results
- `GET /api/workflow/list` - List recent workflows

## 🧪 Testing the Deployment

### 1. Health Check
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{
  "status": "healthy",
  "mode": "production",
  "agent_integration": "subprocess_wrapper"
}
```

### 2. Test Keyword Processing
```bash
curl -X POST "http://localhost:8000/api/calendar/process-keywords" \
  -H "Content-Type: application/json" \
  -d '{
    "keywords": ["AI marketing", "digital strategy"],
    "input_type": "manual"
  }'
```

### 3. Test Topical Authority
```bash
curl -X POST "http://localhost:8000/api/authority/generate-map" \
  -H "Content-Type: application/json" \
  -d '{
    "seed_topic": "Content Marketing",
    "existing_content": [],
    "depth_level": 2
  }'
```

### 4. Run Full Test Suite
```bash
python test_backend.py
```

## 🌐 Frontend Integration

### JavaScript Integration
The backend is designed for seamless frontend integration:

```javascript
// Initialize API client
const api = new SEOAgentAPI();

// Generate calendar
const response = await api.generateCalendar({
    keyword_clusters: ['AI marketing'],
    business_goal: 'traffic',
    content_frequency: 'weekly',
    time_horizon: 90
});

console.log('Workflow started:', response.workflow_id);
```

### WebSocket Connection
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/client-123');

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);
    if (data.type === 'workflow_complete') {
        console.log('Workflow finished!', data);
    }
};
```

## 🔧 Configuration

### Environment Variables

Create `.env` file (optional):
```bash
# API Keys (for full functionality)
GROQ_API_KEY=your_groq_key_here
OPENAI_API_KEY=your_openai_key_here
GOOGLE_API_KEY=your_google_key_here
SERPAPI_API_KEY=your_serpapi_key_here
KEYWORD_EVERYWHERE_API_KEY=your_kw_key_here
YOUTUBE_API_KEY=your_youtube_key_here
REPLICATE_API_TOKEN=your_replicate_token_here

# Server Config
HOST=0.0.0.0
PORT=8000
RELOAD=true
```

### Production Settings

For production deployment:
```bash
# Disable reload in production
RELOAD=false

# Set proper host
HOST=0.0.0.0

# Use production port
PORT=8000
```

## 🐳 Docker Deployment (Optional)

### Dockerfile
```dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install -r requirements.txt

# Copy application files
COPY . .

# Expose port
EXPOSE 8000

# Start server
CMD ["uvicorn", "backend:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Docker Commands
```bash
# Build image
docker build -t seo-agent-backend .

# Run container
docker run -p 8000:8000 -e GROQ_API_KEY=your_key seo-agent-backend
```

## 📊 Monitoring & Logs

### Health Monitoring
- **Endpoint**: `GET /health`
- **Metrics**: Active workflows, connections, timestamps
- **Status**: System health and mode verification

### Workflow Tracking
- Each workflow gets a unique ID
- Track progress with `/api/workflow/status/{id}`
- Get results with `/api/workflow/result/{id}`
- List all workflows with `/api/workflow/list`

### Logging
The backend provides comprehensive logging:
- Request/response logging
- Workflow status updates  
- Error tracking and recovery
- Performance metrics

## 🚨 Troubleshooting

### Common Issues

1. **Port 8000 already in use**:
   ```bash
   lsof -ti:8000 | xargs kill -9
   ```

2. **Agent import errors**:
   - Ensure `agent.py` is in the same directory
   - Check virtual environment is activated
   - Verify all dependencies are installed

3. **CORS errors from frontend**:
   - CORS is enabled for all origins in development
   - For production, update allowed origins in backend.py

4. **Subprocess failures**:
   - Check that agent.py runs independently
   - Verify all Python dependencies are available
   - Backend will fallback to mock data automatically

### Debug Mode

Enable detailed logging:
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

### Performance Optimization

- Use multiple workers: `uvicorn backend:app --workers 4`
- Enable caching for repeated requests
- Monitor memory usage during long workflows

## 🔒 Security Considerations

- API keys should be in `.env` files (not committed to git)
- Use HTTPS in production
- Implement rate limiting if needed
- Monitor for unusual API usage patterns

## 📈 Scaling for Production

### Single Server Deployment
Current setup handles moderate traffic well:
- Async request handling
- Background task processing
- WebSocket connections
- Intelligent fallbacks



## ✅ Deployment Checklist

- [ ] Virtual environment activated
- [ ] Dependencies installed (`uv pip install -r requirements.txt`)
- [ ] `agent.py` file present
- [ ] API keys added to `.env` (optional)
- [ ] Backend starts without errors (`python backend.py`)
- [ ] Health check returns success (`curl localhost:8000/health`)
- [ ] Test suite passes (`python test_backend.py`)
- [ ] Frontend can connect and make requests
- [ ] WebSocket connections work
- [ ] Workflows execute and return results

## 📞 Support & Next Steps

### Integration with HTML Frontend
The backend is fully compatible with the provided HTML frontend (`Content-Creation-Topical-Authority-Agents.html`). Use the JavaScript integration file (`frontend_integration.js`) to connect the frontend to all backend endpoints.


### Team Deployment
Each team member can:
1. Clone the repository
2. Follow the Quick Deployment steps
3. Start their own backend instance
4. Integrate with the frontend
5. Add their API keys for full functionality

---
