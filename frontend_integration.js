/**
 * Frontend Integration Script for SEO Agent Backend
 * ==================================================
 * This script shows how to integrate the HTML frontend with the FastAPI backend
 */

// Backend configuration
const API_BASE_URL = 'http://localhost:8000';
const WS_BASE_URL = 'ws://localhost:8000';

// WebSocket client for real-time updates
class SEOAgentWebSocket {
    constructor(clientId) {
        this.clientId = clientId || `client-${Date.now()}`;
        this.ws = null;
        this.callbacks = {};
    }

    connect() {
        return new Promise((resolve, reject) => {
            this.ws = new WebSocket(`${WS_BASE_URL}/ws/${this.clientId}`);
            
            this.ws.onopen = () => {
                console.log('✅ WebSocket connected');
                resolve();
            };
            
            this.ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                this.handleMessage(data);
            };
            
            this.ws.onerror = (error) => {
                console.error('❌ WebSocket error:', error);
                reject(error);
            };
            
            this.ws.onclose = () => {
                console.log('WebSocket disconnected');
            };
        });
    }

    handleMessage(data) {
        if (data.type === 'workflow_complete' && this.callbacks.onWorkflowComplete) {
            this.callbacks.onWorkflowComplete(data);
        } else if (data.type === 'progress' && this.callbacks.onProgress) {
            this.callbacks.onProgress(data);
        }
    }

    subscribe(workflowId) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({
                type: 'subscribe',
                workflow_id: workflowId
            }));
        }
    }

    on(event, callback) {
        this.callbacks[event] = callback;
    }

    close() {
        if (this.ws) {
            this.ws.close();
        }
    }
}

// API Client for REST endpoints
class SEOAgentAPI {
    constructor() {
        this.baseUrl = API_BASE_URL;
    }

    async request(method, endpoint, data = null, params = null) {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        
        // Add query parameters if provided
        if (params) {
            Object.keys(params).forEach(key => 
                url.searchParams.append(key, params[key])
            );
        }

        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            mode: 'cors'
        };

        if (data && method !== 'GET') {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.error || `HTTP ${response.status}`);
            }
            
            return result;
        } catch (error) {
            console.error(`API Error (${endpoint}):`, error);
            throw error;
        }
    }

    // Calendar Agent Methods
    async processKeywords(keywords, inputType = 'manual') {
        return this.request('POST', '/api/calendar/process-keywords', {
            keywords: keywords,
            input_type: inputType
        });
    }

    async clusterKeywords(keywords) {
        return this.request('POST', '/api/calendar/cluster-keywords', keywords);
    }

    async generateCalendar(settings) {
        return this.request('POST', '/api/calendar/generate', settings);
    }

    // Content Writer Methods
    async generateContent(contentBrief, includeMedia = true, verifySEO = true) {
        return this.request('POST', '/api/writer/generate-content', {
            content_brief: contentBrief,
            include_media: includeMedia,
            verify_seo: verifySEO
        });
    }

    async analyzeSERP(keyword) {
        return this.request('POST', '/api/writer/analyze-serp', keyword);
    }

    async searchVideos(query, maxResults = 3) {
        return this.request('POST', '/api/writer/search-videos', null, {
            query: query,
            max_results: maxResults
        });
    }

    async generateImages(prompts) {
        return this.request('POST', '/api/writer/generate-images', prompts);
    }

    // Topical Authority Methods
    async generateTopicalMap(seedTopic, existingContent = null, depthLevel = 2) {
        return this.request('POST', '/api/authority/generate-map', {
            seed_topic: seedTopic,
            existing_content: existingContent,
            depth_level: depthLevel
        });
    }

    async analyzeContentGaps(seedTopic, existingUrls) {
        return this.request('POST', '/api/authority/analyze-gaps', null, {
            seed_topic: seedTopic,
            existing_urls: existingUrls
        });
    }

    // Utility Methods
    async getKeywordMetrics(keywords) {
        return this.request('POST', '/api/utils/keyword-metrics', keywords);
    }

    async analyzeTrends(topic) {
        return this.request('POST', '/api/utils/trend-analysis', topic);
    }

    // Workflow Methods
    async getWorkflowStatus(workflowId) {
        return this.request('GET', `/api/workflow/status/${workflowId}`);
    }

    async getWorkflowResult(workflowId) {
        return this.request('GET', `/api/workflow/result/${workflowId}`);
    }

    async listWorkflows(limit = 10) {
        return this.request('GET', '/api/workflow/list', null, { limit: limit });
    }
}

// Integration with HTML Frontend
class SEOAgentIntegration {
    constructor() {
        this.api = new SEOAgentAPI();
        this.ws = new SEOAgentWebSocket();
        this.activeWorkflows = new Map();
    }

    async initialize() {
        // Connect WebSocket for real-time updates
        await this.ws.connect();
        
        // Set up WebSocket event handlers
        this.ws.on('onWorkflowComplete', (data) => {
            this.handleWorkflowComplete(data);
        });
        
        this.ws.on('onProgress', (data) => {
            this.updateProgress(data);
        });
        
        console.log('✅ SEO Agent Integration initialized');
    }

    // Calendar Agent Integration
    async handleCalendarGeneration(keywordClusters, businessGoal, frequency, timeHorizon) {
        try {
            // Show loading state
            this.showLoading('Generating content calendar...');
            
            // Generate calendar
            const response = await this.api.generateCalendar({
                keyword_clusters: keywordClusters,
                business_goal: businessGoal,
                content_frequency: frequency,
                time_horizon: timeHorizon
            });
            
            // Track workflow
            this.activeWorkflows.set(response.workflow_id, 'calendar');
            this.ws.subscribe(response.workflow_id);
            
            // Poll for status
            this.pollWorkflowStatus(response.workflow_id);
            
            return response;
        } catch (error) {
            this.showError('Failed to generate calendar: ' + error.message);
            throw error;
        }
    }

    // Content Writer Integration
    async handleContentGeneration(contentBrief) {
        try {
            this.showLoading('Generating content...');
            
            const response = await this.api.generateContent(contentBrief);
            
            this.activeWorkflows.set(response.workflow_id, 'content');
            this.ws.subscribe(response.workflow_id);
            
            this.pollWorkflowStatus(response.workflow_id);
            
            return response;
        } catch (error) {
            this.showError('Failed to generate content: ' + error.message);
            throw error;
        }
    }

    // Topical Authority Integration
    async handleTopicalMapGeneration(seedTopic, existingContent) {
        try {
            this.showLoading('Generating topical map...');
            
            const response = await this.api.generateTopicalMap(
                seedTopic,
                existingContent
            );
            
            // Update UI with topical map
            this.renderTopicalMap(response);
            
            return response;
        } catch (error) {
            this.showError('Failed to generate topical map: ' + error.message);
            throw error;
        }
    }

    // Workflow Management
    async pollWorkflowStatus(workflowId) {
        const checkStatus = async () => {
            try {
                const status = await this.api.getWorkflowStatus(workflowId);
                
                // Update progress bar
                this.updateProgressBar(status.progress);
                this.updateStatusText(status.current_step);
                
                if (status.status === 'completed') {
                    const result = await this.api.getWorkflowResult(workflowId);
                    this.handleWorkflowResult(workflowId, result);
                } else if (status.status === 'failed') {
                    this.showError(`Workflow failed: ${status.error}`);
                } else {
                    // Continue polling
                    setTimeout(() => checkStatus(), 2000);
                }
            } catch (error) {
                console.error('Status check failed:', error);
            }
        };
        
        checkStatus();
    }

    handleWorkflowComplete(data) {
        const workflowType = this.activeWorkflows.get(data.workflow_id);
        console.log(`✅ ${workflowType} workflow completed:`, data.workflow_id);
        
        // Get and display results
        this.api.getWorkflowResult(data.workflow_id).then(result => {
            this.handleWorkflowResult(data.workflow_id, result);
        });
    }

    handleWorkflowResult(workflowId, result) {
        const workflowType = this.activeWorkflows.get(workflowId);
        
        switch (workflowType) {
            case 'calendar':
                this.renderCalendarResults(result.result);
                break;
            case 'content':
                this.renderContentResults(result.result);
                break;
            default:
                console.log('Unknown workflow type:', workflowType);
        }
        
        this.hideLoading();
        this.activeWorkflows.delete(workflowId);
    }

    // UI Update Methods (to be implemented based on your HTML)
    renderCalendarResults(data) {
        console.log('Rendering calendar results:', data);
        // Update calendar UI with data.content_plan and data.content_briefs
        // This would update the calendar grid in your HTML
    }

    renderContentResults(data) {
        console.log('Rendering content results:', data);
        // Update content editor with data.article
        // Update media section with data.media_plan
        // Update SEO score with data.verification_score
    }

    renderTopicalMap(data) {
        console.log('Rendering topical map:', data);
        // Update topical map visualization
        // Show content gaps
        // Update authority score
    }

    showLoading(message) {
        console.log('🔄 Loading:', message);
        // Show loading indicator in UI
    }

    hideLoading() {
        console.log('✅ Loading complete');
        // Hide loading indicator
    }

    showError(message) {
        console.error('❌ Error:', message);
        // Show error message in UI
    }

    updateProgressBar(progress) {
        console.log(`Progress: ${progress}%`);
        // Update progress bar in UI
    }

    updateStatusText(status) {
        console.log(`Status: ${status}`);
        // Update status text in UI
    }
}

// Example usage for Alpine.js integration
function contentAgentsWithBackend() {
    const original = contentAgents();
    const integration = new SEOAgentIntegration();
    
    return {
        ...original,
        integration: integration,
        
        async init() {
            original.init();
            await this.integration.initialize();
        },
        
        async generateCalendar() {
            const result = await this.integration.handleCalendarGeneration(
                this.keywordClusters,
                this.businessGoal,
                this.contentFrequency,
                this.timeHorizon
            );
            console.log('Calendar generation started:', result);
        },
        
        async generateContent() {
            const contentBrief = {
                topic: this.writerSettings.focusKeyword,
                primary_keyword: this.writerSettings.focusKeyword,
                secondary_keywords: [],
                suggested_slug: this.writerSettings.focusKeyword.toLowerCase().replace(/\s+/g, '-'),
                target_audience: 'general',
                tone_of_voice: this.writerSettings.tone.toLowerCase(),
                content_type: this.writerSettings.contentType.toLowerCase(),
                meta_title: `${this.writerSettings.focusKeyword} - Complete Guide`,
                meta_description: `Learn about ${this.writerSettings.focusKeyword}`,
                word_count: this.writerSettings.wordCount
            };
            
            const result = await this.integration.handleContentGeneration(contentBrief);
            console.log('Content generation started:', result);
        },
        
        async generateTopicalMap() {
            const result = await this.integration.handleTopicalMapGeneration(
                this.authoritySettings.seedTopic,
                null // Or parse existing URLs
            );
            console.log('Topical map generated:', result);
        }
    };
}

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.SEOAgentAPI = SEOAgentAPI;
    window.SEOAgentWebSocket = SEOAgentWebSocket;
    window.SEOAgentIntegration = SEOAgentIntegration;
    window.contentAgentsWithBackend = contentAgentsWithBackend;
}