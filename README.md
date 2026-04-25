# 🌊 Flood Mapper

An advanced geospatial dashboard for real-time flood monitoring, risk analysis, and disaster prevention. This platform leverages remote sensing data (USGS/Copernicus), NDWI (Normalized Difference Water Index), and Digital Elevation Models (DEM) to provide actionable insights for disaster management.

![Project Preview](https://img.shields.io/badge/Status-Active-brightgreen)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Django%20%7C%20Postgres-blue)

---

## 🚀 Features

- **Real-time Dashboard:** Monitor active flood events across multiple basins with high-fidelity status indicators.
- **Geospatial Mapping:** Interactive map visualization using Leaflet.js to pinpoint affected zones.
- **Risk Analysis:** Automated NDWI & DEM score calculations to assess flood severity and elevation risks.
- **Early Warnings:** Integrated notification system for upcoming potential threats.
- **Data Integration:** Seamlessly aggregates data from **Copernicus** and **USGS** satellites.
- **Comprehensive Reporting:** Exportable reports for zone-specific flood history and damage assessments.

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 19 (Hooks & Router)
- **Styling:** Tailwind CSS (Modern Glassmorphism Design)
- **Icons:** Lucide React
- **Mapping:** React Leaflet / Leaflet.js
- **Charts:** Recharts for geospatial data visualization

### Backend
- **Framework:** Django 6.0
- **API:** Django REST Framework (DRF)
- **Database:** PostgreSQL (with PostGIS support)
- **CORS:** Cross-Origin Resource Sharing enabled for seamless dev integration

---

## ⚙️ Installation & Setup

### 1. Prerequisites
- **Node.js** (v18+)
- **Python** (v3.11+)
- **PostgreSQL** (PostGIS extension recommended)

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure Database in core/settings.py
# Update the DATABASES setting with your local credentials

# Run migrations
python manage.py migrate

# Start backend server
python manage.py runserver
```

### 3. Frontend Setup
```bash
# Navigate to project root
cd ..

# Install dependencies
npm install

# Start frontend application
npm start
```

---

## 📂 Project Structure

```text
flood-mapper/
├── backend/            # Django Application
│   ├── core/           # Project configuration
│   ├── map_api/        # Core API logic & models
│   └── manage.py
├── src/                # React Source Files
│   ├── components/     # UI Components
│   ├── pages/          # Dashboard Pages
│   └── App.js          # Routing & Layout
├── public/             # Static Assets
└── package.json
```

---

## 📊 Data Models

The core data model `FloodEvent` tracks the following attributes:
- **Zone ID:** Unique identifier for geographic areas.
- **NDWI Score:** Index value for water detection.
- **Elevation:** Ground height relative to sea level.
- **Severity Status:** Categorized risk levels (Critical, Warning, Stable).

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an issue for any bugs or feature requests.

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

*Developed for Geospatial Analysts and Disaster Relief Teams.*
