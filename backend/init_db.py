from database import engine, Base
from models import Agency, Title, Section, Snapshot, SectionText, AgencyMetric, AgencyDelta

def init_db():
    """Initialize the database with all tables"""
    Base.metadata.create_all(bind=engine)
    print("Database initialized successfully!")

if __name__ == "__main__":
    init_db()
