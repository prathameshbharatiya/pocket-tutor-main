from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import asyncio
from datetime import datetime
import openai
import anthropic
from supabase import create_client, Client

# Initialize FastAPI app
app = FastAPI(
    title="Pocket Tutor AI Service",
    description="AI-powered tutoring service for personalized learning",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Initialize clients
openai_client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
anthropic_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
supabase: Client = create_client(
    os.getenv("SUPABASE_URL", ""),
    os.getenv("SUPABASE_SERVICE_KEY", "")
)

# Pydantic models
class ChatMessage(BaseModel):
    content: str
    role: str  # 'user' or 'assistant'
    timestamp: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    session_id: str
    subject: str
    learning_style: Optional[str] = "visual"
    difficulty_level: Optional[str] = "beginner"
    context: Optional[List[Dict[str, Any]]] = []

class TutorResponse(BaseModel):
    content: str
    suggestions: Optional[List[str]] = []
    follow_up_questions: Optional[List[str]] = []
    resources: Optional[List[Dict[str, str]]] = []
    confidence_score: Optional[float] = None

class SubjectRequest(BaseModel):
    name: str
    description: str
    difficulty_level: str

# Authentication dependency
async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    # In a real app, verify the JWT token
    # For MVP, we'll accept any bearer token
    return {"user_id": "demo_user", "email": "demo@example.com"}

# AI Service Functions
async def get_ai_response(
    message: str, 
    subject: str, 
    learning_style: str, 
    difficulty_level: str,
    context: List[Dict[str, Any]]
) -> Dict[str, Any]:
    """Get response from AI service based on provider selection"""
    
    provider = os.getenv("AI_PROVIDER", "openai")
    
    # Prepare context for AI
    system_prompt = f"""You are an expert tutor specializing in {subject}. 
    Adapt your teaching style to the student's learning style ({learning_style}) and 
    adjust the complexity to {difficulty_level} level.
    
    Provide clear, engaging explanations and ask follow-up questions to ensure understanding.
    Keep responses concise but comprehensive."""
    
    messages = [{"role": "system", "content": system_prompt}]
    
    # Add conversation context
    for msg in context[-5:]:  # Last 5 messages for context
        messages.append({
            "role": msg["role"],
            "content": msg["content"]
        })
    
    messages.append({"role": "user", "content": message})
    
    try:
        if provider == "openai":
            response = openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=messages,
                max_tokens=500,
                temperature=0.7
            )
            content = response.choices[0].message.content
            
        elif provider == "anthropic":
            response = anthropic_client.messages.create(
                model="claude-3-sonnet-20240229",
                max_tokens=500,
                messages=messages
            )
            content = response.content[0].text
            
        else:
            raise ValueError(f"Unsupported AI provider: {provider}")
        
        # Generate suggestions and follow-up questions
        suggestions = [
            f"Can you explain more about {subject}?",
            "Can you give me an example?",
            "What are the key concepts I should remember?",
            "How does this relate to other topics?"
        ]
        
        follow_up_questions = [
            f"What specific {subject} concept would you like to explore?",
            "Are you ready for a practice problem?",
            "Would you like to try a different approach to this topic?"
        ]
        
        return {
            "content": content,
            "suggestions": suggestions,
            "follow_up_questions": follow_up_questions,
            "confidence_score": 0.85,
            "tokens_used": 150
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

# API Endpoints

@app.get("/")
async def root():
    return {
        "message": "Pocket Tutor AI Service",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "ai_providers": {
            "openai": bool(os.getenv("OPENAI_API_KEY")),
            "anthropic": bool(os.getenv("ANTHROPIC_API_KEY"))
        }
    }

@app.post("/chat", response_model=TutorResponse)
async def chat_with_tutor(
    request: ChatRequest,
    background_tasks: BackgroundTasks,
    user = Depends(verify_token)
):
    """Main chat endpoint for tutoring"""
    
    try:
        # Get AI response
        ai_response = await get_ai_response(
            message=request.message,
            subject=request.subject,
            learning_style=request.learning_style,
            difficulty_level=request.difficulty_level,
            context=request.context
        )
        
        # Store chat message in database (background task)
        background_tasks.add_task(
            store_chat_message,
            user_id=user["user_id"],
            session_id=request.session_id,
            message=request.message,
            response=ai_response["content"],
            metadata={
                "subject": request.subject,
                "difficulty": request.difficulty_level,
                "learning_style": request.learning_style,
                "tokens_used": ai_response.get("tokens_used")
            }
        )
        
        return TutorResponse(**ai_response)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/subjects/analyze")
async def analyze_subject_performance(
    request: SubjectRequest,
    user = Depends(verify_token)
):
    """Analyze student's performance in a subject"""
    
    # This would typically analyze chat history and progress
    # For MVP, return mock analysis
    
    analysis = {
        "strengths": [
            f"Good understanding of basic {request.name} concepts",
            "Shows enthusiasm for learning",
            "Asks relevant questions"
        ],
        "areas_for_improvement": [
            f"Could benefit from more practice with {request.name}",
            "Consider reviewing foundational concepts",
            "Practice applying concepts to real-world scenarios"
        ],
        "recommended_next_steps": [
            f"Review key {request.name} terminology",
            "Complete practice exercises",
            f"Explore advanced {request.name} topics"
        ],
        "overall_score": 0.75
    }
    
    return analysis

async def store_chat_message(
    user_id: str,
    session_id: str,
    message: str,
    response: str,
    metadata: Dict[str, Any]
):
    """Store chat message in Supabase (background task)"""
    try:
        # Store user message
        await supabase.table("chat_messages").insert({
            "user_id": user_id,
            "session_id": session_id,
            "content": message,
            "role": "user",
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": metadata
        }).execute()
        
        # Store AI response
        await supabase.table("chat_messages").insert({
            "user_id": user_id,
            "session_id": session_id,
            "content": response,
            "role": "assistant",
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": metadata
        }).execute()
        
    except Exception as e:
        print(f"Failed to store chat message: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)