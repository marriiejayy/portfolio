from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

# Your exact database connection pattern
db_url = f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
engine = create_engine(db_url)

SessionLocal = sessionmaker(bind=engine)
db = SessionLocal()

# Portfolio tables following your pattern
create_contacts_table = text("""
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    user_agent TEXT
);
""")

create_analytics_table = text("""
CREATE TABLE IF NOT EXISTS portfolio_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    page_path VARCHAR(255) NOT NULL,
    visit_count INT DEFAULT 1,
    last_visited TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unique_visitor_id VARCHAR(255)
);
""")

create_projects_table = text("""
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    live_url VARCHAR(500),
    github_url VARCHAR(500),
    technologies JSON,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
""")

create_skills_table = text("""
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('frontend', 'backend', 'database', 'tool'),
    proficiency INT CHECK (proficiency BETWEEN 1 AND 100),
    icon VARCHAR(100)
);
""")

# Create all tables
try:
    db.execute(create_contacts_table)
    db.execute(create_analytics_table)
    db.execute(create_projects_table)
    db.execute(create_skills_table)
    db.commit()
    print("✅ Portfolio tables created successfully")
except Exception as e:
    print(f"❌ Error creating tables: {e}")
    db.rollback()