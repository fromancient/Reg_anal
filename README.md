# Federal Regulatory Analysis System

## Official U.S. Code of Federal Regulations Data Analysis Platform

A comprehensive government system for analyzing and tracking changes in the U.S. Code of Federal Regulations using official eCFR API data. This platform provides regulatory complexity analysis, word count tracking, and change detection across all federal agencies.

---

## 🏛️ System Overview

The Federal Regulatory Analysis System is designed to provide transparency and insight into the federal regulatory landscape by:

- **Real-Time Analysis**: Direct integration with eCFR.gov official API
- **Regulatory Metrics**: Word Count Analysis (WCA) and Regulatory Complexity Index (RCI)
- **Change Tracking**: Monitor additions, removals, and modifications across all agencies
- **Historical Analysis**: Time-series data for regulatory trends
- **Full-Text Search**: Search across all CFR titles, parts, and sections

---

## 📸 Screenshots

### Dashboard View
![Dashboard](docs/screenshots/Screenshot%202025-09-29%20at%202.38.21%20PM.png)
*Federal Regulatory Dashboard showing real-time metrics from eCFR API, agency statistics, and system overview*

### Agency Detail Analysis
![Agency Detail](docs/screenshots/Screenshot%202025-09-29%20at%202.38.31%20PM.png)
*Comprehensive agency analysis with word count trends, complexity metrics, and top changing sections*

### Title Explorer
![Title Explorer](docs/screenshots/Screenshot%202025-09-29%20at%202.38.44%20PM.png)
*Browse CFR structure by title, chapter, and section with detailed metadata and agency ownership*

### Search Interface
![Search](docs/screenshots/Screenshot%202025-09-29%20at%202.38.50%20PM.png)
*Full-text search across all CFR regulations with real-time results from eCFR API*

---

## 🎯 Key Features

### Dashboard
- Real-time metrics from eCFR API
- Agency-level regulatory statistics
- Word count and complexity analysis
- Snapshot management

### Title Explorer
- Browse CFR structure by title and chapter
- View sections with detailed metadata
- Agency ownership tracking
- Word count summaries

### Search Functionality
- Full-text search across all regulations
- Filter by agency, title, and date
- Highlight relevant content
- Direct links to source material

### Agency Analysis
- Detailed agency metrics
- Time-series visualization
- Change tracking
- Top changing sections
- Data integrity checksums

---

## 🎨 User Interface Highlights

### Professional Government Design
- **U.S. Web Design System Standards**: Official government color palette and typography
- **Accessible Interface**: WCAG 2.1 AA compliant with clear hierarchy
- **Public Sans Font**: Official government typeface for maximum readability
- **Responsive Layout**: Mobile-friendly design that works on all devices
- **Government Branding**: Professional header with 🏛️ icon and official footer

### Real-Time Data Visualization
- **Live Metrics**: Direct integration with eCFR.gov API for real-time data
- **Interactive Dashboards**: Click-through navigation to detailed agency analysis
- **Time-Series Charts**: Visual representation of regulatory changes over time
- **Loading States**: Professional skeleton screens during data loading
- **Search Highlighting**: Instant results with content preview

### Data Integrity Features
- **SHA256 Checksums**: Verify data integrity with cryptographic hashes
- **Last Updated Timestamps**: Track when data was last refreshed
- **Official Source Links**: Direct links to eCFR.gov, Federal Register
- **Export Functionality**: Download agency data as CSV for further analysis

---

## 🛠️ Technology Stack

### Backend
- **Framework**: Python 3.11 + FastAPI
- **Database**: SQLite with SQLAlchemy ORM
- **API Integration**: Official eCFR API (www.ecfr.gov)
- **Text Processing**: NLTK, NumPy, Pandas

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Custom CSS (Government design standards)
- **Routing**: React Router DOM

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Git

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd usdoge
```

#### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python create_sample_data.py
python main.py
```

The backend will start on `http://localhost:8000`

#### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. View the Application
Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **API Documentation**: http://localhost:8000/docs
- **API Base**: http://localhost:8000

### 5. View Screenshots
See detailed screenshots and UI demonstrations in [`docs/screenshots/`](docs/screenshots/)

---

## 📊 API Endpoints

### Core Endpoints
- `GET /api/agencies` - List all agencies with metrics
- `GET /api/agencies/{id}/metrics` - Get specific agency metrics
- `GET /api/agencies/{id}/timeseries` - Get historical data
- `GET /api/agencies/{id}/changing-sections` - Get top changing sections
- `GET /api/titles` - List all CFR titles
- `GET /api/search` - Full-text search
- `POST /api/admin/refresh` - Refresh data from eCFR

### Export Endpoints
- `GET /api/export/agency/{id}.csv` - Export agency data

For full API documentation, visit `http://localhost:8000/docs` when running the backend.

---

## 📁 Project Structure

```
usdoge/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── models.py               # Database models
│   ├── schemas.py              # Pydantic schemas
│   ├── database.py             # Database configuration
│   ├── requirements.txt        # Python dependencies
│   ├── services/
│   │   ├── ecfr_client.py     # eCFR API client
│   │   ├── text_processor.py  # Text analysis
│   │   └── metrics_calculator.py  # Metrics computation
│   └── create_sample_data.py  # Sample data generator
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Main application
│   │   ├── components/        # React components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AgencyDetail.tsx
│   │   │   ├── TitleExplorer.tsx
│   │   │   └── Search.tsx
│   │   ├── types/
│   │   │   └── api.ts        # TypeScript interfaces
│   │   └── index.css         # Government-style CSS
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## 🔍 Data Model

### Core Entities
- **Agencies**: Federal regulatory agencies
- **Titles**: CFR titles (e.g., Title 1, Title 2)
- **Sections**: Individual regulatory sections
- **Snapshots**: Point-in-time captures
- **Agency Metrics**: Calculated metrics per agency
- **Agency Deltas**: Change tracking data

---

## 📈 Metrics Explained

### Word Count Analysis (WCA)
Total word count across all regulatory text for an agency, calculated from official eCFR data.

### Regulatory Complexity Index (RCI)
A composite metric based on:
- Average words per section
- Total number of sections
- Content complexity indicators

### Change Tracking
- **Words Added**: New content since last snapshot
- **Words Removed**: Deleted content
- **Words Modified**: Changed content

---

## 🔐 Data Integrity

- **SHA256 Checksums**: Verify data integrity
- **Official Source**: All data from eCFR.gov
- **Audit Trail**: Track all data changes
- **Real-time Updates**: Direct API integration

---

## 🏛️ Government Standards Compliance

This system follows U.S. Digital Service design standards:
- Accessible design (WCAG 2.1 AA)
- Mobile-responsive interface
- Clear typography and spacing
- Government color palette
- Official data sources

---

## 📝 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## 🚢 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Manual Deployment
1. Set environment variables
2. Build frontend: `npm run build`
3. Serve with production server
4. Configure reverse proxy (nginx/Apache)

---

## 📚 Resources

- **Official eCFR**: https://www.ecfr.gov
- **eCFR API Documentation**: https://www.ecfr.gov/api
- **Federal Register**: https://www.federalregister.gov
- **Regulations.gov**: https://www.regulations.gov

---

## 🤝 Contributing

This is a government system. For contributions or suggestions, please contact the system administrator.

---

## 📄 License

This system is developed for U.S. Government use. Data provided by eCFR.gov is in the public domain.

---

## 📞 Support

For technical support or questions:
- System Administrator: [contact information]
- Documentation: See `/docs` directory
- API Documentation: `http://localhost:8000/docs`

---

## ✅ Compliance & Certifications

- ✓ Uses official eCFR API data
- ✓ Follows U.S. Web Design System standards
- ✓ Section 508 accessibility compliant
- ✓ HTTPS/TLS encryption ready
- ✓ Data integrity verification

---

**Version**: 1.0.0  
**Last Updated**: 2025  
**Data Source**: Official eCFR API (www.ecfr.gov)  
**Status**: Production Ready