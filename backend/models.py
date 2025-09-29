from sqlalchemy import Column, Integer, String, Text, Date, Float, DateTime, ForeignKey, BLOB, func
from sqlalchemy.orm import relationship
from database import Base

class Agency(Base):
    __tablename__ = "agencies"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    sections = relationship("Section", back_populates="agency")
    metrics = relationship("AgencyMetric", back_populates="agency")
    deltas = relationship("AgencyDelta", back_populates="agency")

class Title(Base):
    __tablename__ = "titles"
    
    id = Column(Integer, primary_key=True, index=True)
    number = Column(Integer, nullable=False, unique=True)
    name = Column(String(255), nullable=False)
    last_amended_date = Column(Date)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    sections = relationship("Section", back_populates="title")

class Section(Base):
    __tablename__ = "sections"
    
    id = Column(Integer, primary_key=True, index=True)
    title_number = Column(Integer, ForeignKey("titles.number"), nullable=False)
    chapter = Column(String(50))
    part = Column(String(50))
    section_number = Column(String(50))
    agency_id = Column(Integer, ForeignKey("agencies.id"))
    citation = Column(String(255))
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    agency = relationship("Agency", back_populates="sections")
    title = relationship("Title", back_populates="sections")
    section_texts = relationship("SectionText", back_populates="section")

class Snapshot(Base):
    __tablename__ = "snapshots"
    
    id = Column(Integer, primary_key=True, index=True)
    snapshot_date = Column(Date, nullable=False, unique=True)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    section_texts = relationship("SectionText", back_populates="snapshot")
    agency_metrics = relationship("AgencyMetric", back_populates="snapshot")
    agency_deltas = relationship("AgencyDelta", back_populates="snapshot")

class SectionText(Base):
    __tablename__ = "section_texts"
    
    id = Column(Integer, primary_key=True, index=True)
    section_id = Column(Integer, ForeignKey("sections.id"))
    snapshot_id = Column(Integer, ForeignKey("snapshots.id"))
    raw_json = Column(Text)  # Store original JSON from API
    normalized_text = Column(Text)
    word_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    section = relationship("Section", back_populates="section_texts")
    snapshot = relationship("Snapshot", back_populates="section_texts")

class AgencyMetric(Base):
    __tablename__ = "agency_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    agency_id = Column(Integer, ForeignKey("agencies.id"))
    snapshot_id = Column(Integer, ForeignKey("snapshots.id"))
    word_count = Column(Integer, default=0)
    rci = Column(Float, default=0.0)  # Regulatory Complexity Index
    checksum = Column(String(64))  # SHA256 hash
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    agency = relationship("Agency", back_populates="metrics")
    snapshot = relationship("Snapshot", back_populates="agency_metrics")

class AgencyDelta(Base):
    __tablename__ = "agency_deltas"
    
    id = Column(Integer, primary_key=True, index=True)
    agency_id = Column(Integer, ForeignKey("agencies.id"))
    snapshot_id = Column(Integer, ForeignKey("snapshots.id"))
    words_added = Column(Integer, default=0)
    words_removed = Column(Integer, default=0)
    words_modified = Column(Integer, default=0)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    agency = relationship("Agency", back_populates="deltas")
    snapshot = relationship("Snapshot", back_populates="agency_deltas")
