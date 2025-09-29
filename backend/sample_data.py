#!/usr/bin/env python3
"""
Sample data script to populate the database with mock data for testing
"""

import asyncio
from datetime import datetime, date
from database import SessionLocal, engine
from models import Agency, Title, Section, Snapshot, SectionText, AgencyMetric, AgencyDelta
from database import Base

def create_sample_data():
    """Create sample data for testing"""
    # Create all tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        # Create sample agencies
        agencies_data = [
            {
                "name": "Department of Agriculture",
                "slug": "agriculture-department",
            },
            {
                "name": "Department of Commerce",
                "slug": "commerce-department",
            },
            {
                "name": "Department of Defense",
                "slug": "defense-department",
            },
            {
                "name": "Department of Energy",
                "slug": "energy-department",
            },
            {
                "name": "Environmental Protection Agency",
                "slug": "epa",
            }
        ]
        
        agencies = []
        for agency_data in agencies_data:
            agency = Agency(**agency_data)
            db.add(agency)
            agencies.append(agency)
        
        db.commit()
        
        # Create sample titles
        titles_data = [
            {"number": 1, "name": "General Provisions", "last_amended_date": date(2024, 1, 15)},
            {"number": 2, "name": "Federal Financial Assistance", "last_amended_date": date(2024, 1, 20)},
            {"number": 3, "name": "The President", "last_amended_date": date(2024, 1, 10)},
        ]
        
        titles = []
        for title_data in titles_data:
            title = Title(**title_data)
            db.add(title)
            titles.append(title)
        
        db.commit()
        
        # Create sample sections
        sections_data = [
            {
                "title_number": 1,
                "chapter": "I",
                "part": "1",
                "section_number": "1.1",
                "agency_id": agencies[0].id,
                "citation": "1 CFR 1.1 - General Provisions"
            },
            {
                "title_number": 1,
                "chapter": "I", 
                "part": "1",
                "section_number": "1.2",
                "agency_id": agencies[0].id,
                "citation": "1 CFR 1.2 - Definitions"
            },
            {
                "title_number": 2,
                "chapter": "I",
                "part": "200",
                "section_number": "200.1",
                "agency_id": agencies[1].id,
                "citation": "2 CFR 200.1 - Purpose"
            },
            {
                "title_number": 3,
                "chapter": "I",
                "part": "100",
                "section_number": "100.1",
                "agency_id": agencies[2].id,
                "citation": "3 CFR 100.1 - Standards of Conduct"
            }
        ]
        
        sections = []
        for section_data in sections_data:
            section = Section(**section_data)
            db.add(section)
            sections.append(section)
        
        db.commit()
        
        # Create sample snapshots
        snapshot = Snapshot(snapshot_date=date.today())
        db.add(snapshot)
        db.commit()
        
        # Create sample section texts
        sample_texts = [
            "This section establishes the general provisions for federal regulations. It defines key terms and concepts used throughout the Code of Federal Regulations.",
            "Definitions section containing important terminology and concepts used in federal financial assistance programs.",
            "This section outlines the purpose and scope of federal financial assistance regulations, including compliance requirements.",
            "Standards of conduct for federal employees, including ethical guidelines and disclosure requirements."
        ]
        
        for i, section in enumerate(sections):
            section_text = SectionText(
                section_id=section.id,
                snapshot_id=snapshot.id,
                raw_json='{"content": "sample json data"}',
                normalized_text=sample_texts[i % len(sample_texts)],
                word_count=len(sample_texts[i % len(sample_texts)].split())
            )
            db.add(section_text)
        
        db.commit()
        
        # Create sample agency metrics
        for i, agency in enumerate(agencies):
            word_count = 1000 + (i * 500)  # Varying word counts
            rci = 20 + (i * 15)  # Varying RCI scores
            
            metric = AgencyMetric(
                agency_id=agency.id,
                snapshot_id=snapshot.id,
                word_count=word_count,
                rci=rci,
                checksum=f"sample_checksum_{agency.id}_{snapshot.id}"
            )
            db.add(metric)
        
        db.commit()
        
        # Create sample agency deltas
        for i, agency in enumerate(agencies):
            delta = AgencyDelta(
                agency_id=agency.id,
                snapshot_id=snapshot.id,
                words_added=50 + (i * 10),
                words_removed=20 + (i * 5),
                words_modified=30 + (i * 8)
            )
            db.add(delta)
        
        db.commit()
        
        print("✅ Sample data created successfully!")
        print(f"   - {len(agencies)} agencies")
        print(f"   - {len(titles)} titles") 
        print(f"   - {len(sections)} sections")
        print(f"   - 1 snapshot")
        print(f"   - {len(sections)} section texts")
        print(f"   - {len(agencies)} agency metrics")
        print(f"   - {len(agencies)} agency deltas")
        
    except Exception as e:
        print(f"❌ Error creating sample data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_sample_data()
