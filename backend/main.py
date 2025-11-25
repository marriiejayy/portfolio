from fastapi import FastAPI, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware  
from dotenv import load_dotenv
from pydantic import BaseModel, Field, validator
from sqlalchemy import text
from database import db
import json
import os
import re
from typing import List, Optional

load_dotenv()

app = FastAPI(
    title="Portfolio API",
    version="1.0.0",
    description="Backend API for developer portfolio"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Portfolio API",
        "status": "running",
        "version": "1.0.0",
        "endpoints": {
            "contact": "POST /contact",
            "projects": "GET /projects", 
            "analytics": "POST /analytics/page-view",
            "skills": "GET /skills",
            "health": "GET /health",
            "admin_contacts": "GET /admin/contacts"
        }
    }


# ========== CONTACT FORM ENDPOINTS ==========

class ContactMessage(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, example="Adesina Mariam")
    email: str = Field(..., min_length=5, example="mariam@example.com")
    message: str = Field(..., min_length=2, example="Hello, I'm interested in your work!")
    
    @validator('email')
    def validate_email(cls, v):
        if not re.match(r'^[^@]+@[^@]+\.[^@]+$', v):
            raise ValueError('Invalid email format')
        return v

@app.post("/contact", status_code=status.HTTP_201_CREATED)
def submit_contact(input: ContactMessage, request: Request):
    try:
        print(f" Received contact from: {input.name} ({input.email})")
        
        add_contact_query = text("""
            INSERT INTO contacts (name, email, message, ip_address, user_agent)
            VALUES (:name, :email, :message, :ip_address, :user_agent)                
        """)

        db.execute(
            add_contact_query,
            {
                "name": input.name,
                "email": input.email, 
                "message": input.message,
                "ip_address": request.client.host if request.client else None,
                "user_agent": request.headers.get("user-agent")
            },
        )
        db.commit()
        
        print(" Contact saved to database successfully!")

        return {
            "message": "Message sent successfully!",
            "contact": {"name": input.name, "email": input.email},
        }

    except Exception as e:
        db.rollback()
        print(f"Database error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to send message: {str(e)}"
        )


# ========== PROJECTS ENDPOINTS ==========

class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=255, example="E-Commerce Platform")
    description: str = Field(..., min_length=10, example="Full-stack online store with React and FastAPI")
    image_url: Optional[str] = Field(None, example="https://example.com/image.jpg")
    live_url: Optional[str] = Field(None, example="https://myapp.com")
    github_url: Optional[str] = Field(None, example="https://github.com/user/repo")
    technologies: List[str] = Field(..., example=["React", "FastAPI", "MySQL"])
    featured: bool = Field(False, example=True)

# Sample projects data matching frontend
SAMPLE_PROJECTS = [
    {
        "title": "E-Commerce Platform",
        "description": "Full-stack online store with user authentication, cart system, and payment integration.",
        "image_url": None,
        "live_url": "#",
        "github_url": "#", 
        "technologies": ["React", "FastAPI", "MySQL", "Tailwind CSS"],
        "featured": True
    },
    {
        "title": "The rise of Nigerian E-commerce", 
        "description": "Responsive E-commerce website with layout and grid.",
        "image_url": None,
        "live_url": "#",
        "github_url": "#",
        "technologies": ["React", "Tailwind CSS", "Vite"],
        "featured": True
    },
    {
        "title": "REST API Service",
        "description": "FastAPI backend with authentication, CRUD operations, and database integration.",
        "image_url": None, 
        "live_url": "#",
        "github_url": "#",
        "technologies": ["FastAPI", "Python", "MySQL", "JWT"],
        "featured": False
    },
    {
        "title": "Task Management App",
        "description": "Drag and drop task manager with real-time updates and team collaboration.",
        "image_url": None,
        "live_url": "#",
        "github_url": "#",
        "technologies": ["React", "Node.js", "MongoDB", "Socket.io"],
        "featured": False
    },
    {
        "title": "Weather Dashboard",
        "description": "Real-time weather application with location detection and forecasts.",
        "image_url": None,
        "live_url": "#",
        "github_url": "#",
        "technologies": ["React", "API Integration", "Chart.js"],
        "featured": False
    },
    {
        "title": "Blog API",
        "description": "Content management system with user roles, comments, and file uploads.",
        "image_url": None,
        "live_url": "#",
        "github_url": "#",
        "technologies": ["FastAPI", "MySQL", "Authentication"],
        "featured": False
    }
]

@app.get("/projects")
def get_projects(featured_only: bool = False):
    """
    Get all projects or only featured projects
    """
    try:
        if featured_only:
            query = text("SELECT * FROM projects WHERE featured = TRUE ORDER BY created_at DESC")
        else:
            query = text("SELECT * FROM projects ORDER BY created_at DESC")
            
        result = db.execute(query).mappings().all()
        
        # Convert JSON technologies to list
        projects = []
        for row in result:
            project_dict = dict(row)
            # Handle technologies JSON field
            if isinstance(project_dict.get('technologies'), str):
                project_dict['technologies'] = json.loads(project_dict['technologies'])
            elif project_dict.get('technologies') is None:
                project_dict['technologies'] = []
                
            projects.append(project_dict)
        
        return {
            "message": "Projects fetched successfully",
            "count": len(projects),
            "projects": projects
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch projects: {str(e)}"
        )

@app.get("/projects/{project_id}")
def get_project(project_id: int):
    """
    Get a single project by ID
    """
    try:
        query = text("SELECT * FROM projects WHERE id = :project_id")
        result = db.execute(query, {"project_id": project_id}).mappings().fetchone()
        
        if not result:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Project with ID {project_id} not found"
            )
            
        project_dict = dict(result)
        # Handle technologies JSON field
        if isinstance(project_dict.get('technologies'), str):
            project_dict['technologies'] = json.loads(project_dict['technologies'])
        elif project_dict.get('technologies') is None:
            project_dict['technologies'] = []
            
        return {
            "message": "Project fetched successfully",
            "project": project_dict
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch project: {str(e)}"
        )

@app.post("/projects", status_code=status.HTTP_201_CREATED)
def create_project(project: ProjectCreate):
    """
    Create a new project
    """
    try:
        query = text("""
            INSERT INTO projects (title, description, image_url, live_url, github_url, technologies, featured)
            VALUES (:title, :description, :image_url, :live_url, :github_url, :technologies, :featured)
        """)
        
        result = db.execute(
            query,
            {
                "title": project.title,
                "description": project.description,
                "image_url": project.image_url,
                "live_url": project.live_url,
                "github_url": project.github_url,
                "technologies": json.dumps(project.technologies),
                "featured": project.featured
            }
        )
        db.commit()
        
        new_id = result.lastrowid
        
        return {
            "message": "Project created successfully",
            "project_id": new_id,
            "project": project.dict()
        }
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create project: {str(e)}"
        )

@app.post("/projects/seed")
def seed_projects():
    """
    Seed the database with sample projects
    """
    try:
        # Clear existing projects
        db.execute(text("DELETE FROM projects"))
        
        # Insert sample projects
        for project in SAMPLE_PROJECTS:
            query = text("""
                INSERT INTO projects (title, description, image_url, live_url, github_url, technologies, featured)
                VALUES (:title, :description, :image_url, :live_url, :github_url, :technologies, :featured)
            """)
            
            db.execute(
                query,
                {
                    "title": project["title"],
                    "description": project["description"],
                    "image_url": project["image_url"],
                    "live_url": project["live_url"],
                    "github_url": project["github_url"],
                    "technologies": json.dumps(project["technologies"]),
                    "featured": project["featured"]
                }
            )
        
        db.commit()
        
        return {
            "message": "Sample projects seeded successfully",
            "count": len(SAMPLE_PROJECTS)
        }
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to seed projects: {str(e)}"
        )

@app.get("/tech-stack")
def get_all_technologies():
    """
    Get all unique technologies used across projects
    """
    try:
        query = text("SELECT technologies FROM projects")
        result = db.execute(query).fetchall()
        
        all_tech = set()
        for row in result:
            tech_list = row[0] if row[0] else '[]'
            if isinstance(tech_list, str):
                tech_list = json.loads(tech_list)
            all_tech.update(tech_list)
        
        return {
            "technologies": sorted(list(all_tech)),
            "count": len(all_tech)
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch technologies: {str(e)}"
        )


# ========== ADMIN ENDPOINTS ==========

@app.get("/admin/contacts")
def get_all_contacts():
    """
    Get all contact form submissions
    """
    try:
        query = text("SELECT * FROM contacts ORDER BY submitted_at DESC")
        result = db.execute(query).mappings().all()
        
        return {
            "message": "Contacts fetched successfully",
            "count": len(result),
            "contacts": result
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch contacts: {str(e)}"
        )


# ========== SKILLS ENDPOINTS ==========

@app.get("/skills")
def get_skills():
    """
    Get all skills and their proficiency levels
    """
    try:
        query = text("SELECT * FROM skills ORDER BY category, proficiency DESC")
        result = db.execute(query).mappings().all()
        
        return {
            "message": "Skills fetched successfully",
            "count": len(result),
            "skills": result
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch skills: {str(e)}"
        )


# ========== ANALYTICS ENDPOINTS ==========

@app.post("/analytics/page-view")
def track_page_view(request: Request, page_path: str):
    """
    Track portfolio page views
    """
    try:
        # Your pattern for database operations
        track_query = text("""
            INSERT INTO portfolio_analytics (page_path, unique_visitor_id)
            VALUES (:page_path, :visitor_id)
            ON DUPLICATE KEY UPDATE 
            visit_count = visit_count + 1,
            last_visited = CURRENT_TIMESTAMP
        """)
        
        visitor_id = request.headers.get("user-agent", "") + str(request.client.host if request.client else "")
        
        db.execute(
            track_query,
            {"page_path": page_path, "visitor_id": visitor_id}
        )
        db.commit()

        return {"message": "Page view tracked successfully"}
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to track page view: {str(e)}"
        )

@app.get("/analytics/summary")
def get_analytics_summary():
    """
    Get portfolio analytics summary
    """
    try:
        # Total visits
        total_visits_query = text("SELECT SUM(visit_count) as total_visits FROM portfolio_analytics")
        total_visits = db.execute(total_visits_query).scalar() or 0
        
        # Unique pages
        unique_pages_query = text("SELECT COUNT(DISTINCT page_path) as unique_pages FROM portfolio_analytics")
        unique_pages = db.execute(unique_pages_query).scalar() or 0
        
        # Most visited page
        popular_page_query = text("""
            SELECT page_path, visit_count 
            FROM portfolio_analytics 
            ORDER BY visit_count DESC 
            LIMIT 1
        """)
        popular_page = db.execute(popular_page_query).mappings().fetchone()
        
        return {
            "total_visits": total_visits,
            "unique_pages": unique_pages,
            "most_visited_page": dict(popular_page) if popular_page else None
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch analytics: {str(e)}"
        )


# ========== HEALTH CHECK ==========

@app.get("/health")
def health_check():
    try:
        # Your exact health check pattern
        db.execute(text("SELECT 1"))
        return {
            "status": "healthy",
            "database": "connected",
            "api": "running"
        }
    except Exception as e:
        return {
            "status": "unhealthy", 
            "database": "disconnected",
            "error": str(e)
        }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)