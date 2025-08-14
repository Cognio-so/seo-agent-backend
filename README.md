# SEO Agent Backend

🚀 **Production-ready FastAPI backend for AI-powered SEO content creation and topical authority systems.**

[\![Python](https://img.shields.io/badge/python-v3.12+-blue.svg)](https://www.python.org/downloads/)
[\![FastAPI](https://img.shields.io/badge/FastAPI-v2.0.0-green.svg)](https://fastapi.tiangolo.com/)
[\![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ Features

- 🤖 **Full Agent Integration** - Wraps existing agent logic via subprocess isolation
- 🔄 **Real-time Updates** - WebSocket support for live workflow progress
- 🎯 **Three Agent Types** - Calendar, Content Writer, and Topical Authority agents
- 🛡️ **Intelligent Fallbacks** - Enhanced mock data when agent logic is unavailable
- 📊 **Comprehensive API** - RESTful endpoints with full OpenAPI documentation
- 🌐 **Frontend Ready** - CORS-enabled for direct browser integration

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   HTML Frontend │────│  FastAPI Backend│────│   Agent Logic   │
│   (Browser)     │    │  (REST + WS)    │    │  (Subprocess)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Core Components

- **FastAPI Application** - Modern async web framework
- **Subprocess Isolation** - Avoids dependency conflicts
- **Background Tasks** - Async workflow processing
- **WebSocket Manager** - Real-time notifications
- **Workflow Manager** - Status tracking and results

## 🚀 Quick Start

### Prerequisites
- Python 3.12+
- Virtual environment
- API keys (optional for mock mode)

### Installation

```bash
# Clone repository
git clone https://github.com/Cognio-so/seo-agent-backend.git
cd seo-agent-backend

# Setup virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
uv pip install -r requirements.txt

# Start server
python backend.py
```

### Access Points
- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health
- **WebSocket**: ws://localhost:8000/ws/{client_id}

## 📡 API Endpoints

### Calendar Agent
- `POST /api/calendar/process-keywords` - Process and enrich keywords
- `POST /api/calendar/generate` - Generate content calendar

### Content Writer Agent
- `POST /api/writer/generate-content` - Generate SEO-optimized content
- `POST /api/writer/analyze-serp` - Analyze search engine results

### Topical Authority Agent
- `POST /api/authority/generate-map` - Generate topical authority maps
- `POST /api/authority/analyze-gaps` - Identify content gaps

### Workflow Management
- `GET /api/workflow/status/{id}` - Check workflow status
- `GET /api/workflow/result/{id}` - Get workflow results

## 🧪 Testing

Run the comprehensive test suite:

```bash
python test_backend.py
```

## 🔧 Configuration

### Environment Variables

Create `.env` file (optional):
```bash
GROQ_API_KEY=your_groq_key
OPENAI_API_KEY=your_openai_key
GOOGLE_API_KEY=your_google_key
SERPAPI_API_KEY=your_serpapi_key
# ... other API keys
```

### Production Settings
```bash
HOST=0.0.0.0
PORT=8000
RELOAD=false
```

## 🐳 Docker Deployment

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "backend:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t seo-agent-backend .
docker run -p 8000:8000 seo-agent-backend
```

## 🌐 Frontend Integration

### JavaScript Example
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

// WebSocket connection
const ws = new WebSocket('ws://localhost:8000/ws/client-123');
ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('Workflow update:', data);
};
```

## 📋 Project Structure

```
seo-agent-backend/
├── backend.py                 # Main FastAPI application
├── agent.py                   # Original SEO agent logic
├── requirements.txt           # Python dependencies
├── test_backend.py           # API test suite
├── frontend_integration.js   # JavaScript client library
├── DEPLOYMENT_GUIDE.md      # Production deployment guide
├── README_BACKEND.md        # Technical documentation
└── .env.example            # Environment variables template
```

## 🚨 Troubleshooting

### Common Issues

1. **Port 8000 in use**: `lsof -ti:8000 | xargs kill -9`
2. **Import errors**: Ensure `agent.py` is present and dependencies are installed
3. **CORS errors**: Check frontend origin configuration
4. **Subprocess failures**: Backend automatically falls back to mock data

## 📊 Monitoring

- **Health Check**: `GET /health` - System status and metrics
- **Workflow Tracking**: Track progress with workflow IDs
- **WebSocket Events**: Real-time updates for long-running processes
- **Comprehensive Logging**: Request/response and error tracking

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: `/docs` endpoint for interactive API docs
- **Issues**: GitHub Issues for bug reports and feature requests
- **Discussions**: GitHub Discussions for questions and community support

---

**Built with ❤️ for modern SEO content creation workflows**
EOF < /dev/null