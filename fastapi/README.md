# EQ Management API - Refactored

This is a production-ready FastAPI application for EQ (Engineering Qualification) management, featuring embedding generation and Excel file creation capabilities.

## 🏗️ Architecture

The application has been refactored following production best practices with a clean, modular architecture:

```
fastapi/
├── app/                          # Main application package
│   ├── __init__.py
│   ├── main.py                   # FastAPI app configuration
│   ├── core/                     # Core configuration
│   │   ├── __init__.py
│   │   ├── config.py            # Settings and environment variables
│   │   ├── logging.py           # Logging configuration
│   │   └── middleware.py        # Middleware setup
│   ├── models/                   # Pydantic models
│   │   ├── __init__.py
│   │   └── schemas.py           # Request/response schemas
│   ├── services/                 # Business logic
│   │   ├── __init__.py
│   │   ├── aws_service.py       # AWS S3 operations
│   │   ├── embedding_service.py # Sentence transformer operations
│   │   └── excel_service.py     # Excel generation logic
│   ├── api/                      # API routes
│   │   ├── __init__.py
│   │   ├── embeddings.py        # Embedding endpoints
│   │   └── excel.py             # Excel generation endpoints
│   ├── database/                 # Database operations
│   │   ├── __init__.py
│   │   └── connection.py        # Database connection management
│   └── utils/                    # Utility functions
│       ├── __init__.py
│       └── excel_utils.py       # Excel manipulation utilities
├── main.py                       # Application entry point
├── requirements.txt              # Python dependencies
├── template.xlsx                 # Excel template file
└── README_REFACTORED.md         # This file
```

## 🚀 Features

### Production-Ready Features
- **Structured Configuration**: Environment-based settings with Pydantic
- **Comprehensive Logging**: Rotating file logs with configurable levels
- **Middleware Stack**: CORS, trusted hosts, request timing
- **Error Handling**: Proper HTTP status codes and error responses
- **Health Checks**: Basic and detailed health check endpoints
- **Modular Design**: Separation of concerns with clear boundaries

### Core Functionality
- **Embedding Generation**: Create embeddings using SentenceTransformer
- **Batch Embedding Updates**: Update embeddings for multiple questions
- **Excel Generation**: Generate Excel files from EQ data with images
- **AWS S3 Integration**: Download images from S3 for Excel inclusion
- **Database Operations**: PostgreSQL integration with connection pooling

## 🛠️ Setup

### Prerequisites
- Python 3.8+
- PostgreSQL database
- AWS S3 bucket (for image storage)

### Installation

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Environment Configuration**:
   Create a `.env` file with the following variables:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/dbname
   AWS_S3_ACCESS_KEY=your_access_key
   AWS_S3_SECRET_KEY=your_secret_key
   AWS_S3_REGION=your_region
   AWS_S3_BUCKET=your_bucket_name
   ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
   DEBUG=false
   ```

3. **Run the application**:
   ```bash
   python main.py
   ```

   Or with uvicorn directly:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```

## 📚 API Documentation

### Endpoints

#### Health Checks
- `GET /` - Basic health check
- `GET /health` - Detailed health check with app info

#### Embeddings
- `POST /embeddings/embed` - Generate embedding for text
- `POST /embeddings/update-embeddings` - Update embeddings for all questions

#### Excel Generation
- `POST /excel/generate` - Generate Excel file from EQ data

### API Documentation
Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🏭 Production Deployment

### Docker Support
The existing Dockerfile should work with the refactored structure. Update the CMD if needed:

```dockerfile
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Variables
Ensure all required environment variables are set in your production environment.

### Logging
Logs are written to both console and rotating files (`app.log`). Configure log levels using the `DEBUG` environment variable.

### Monitoring
- Request timing is logged for performance monitoring
- Slow requests (>1s) are automatically logged as warnings
- Health check endpoints for load balancer integration

## 🔧 Configuration

### Settings
All configuration is centralized in `app/core/config.py` using Pydantic Settings:

- **Database**: PostgreSQL connection string
- **AWS**: S3 credentials and bucket configuration
- **CORS**: Allowed origins for cross-origin requests
- **Logging**: Debug mode and log levels

### Middleware
- **CORS**: Configurable origins, methods, and headers
- **Trusted Hosts**: Security middleware for production
- **Request Timing**: Performance monitoring

## 🧪 Testing

The modular structure makes testing easier:

```python
# Example test structure
tests/
├── test_services/
│   ├── test_embedding_service.py
│   ├── test_excel_service.py
│   └── test_aws_service.py
├── test_api/
│   ├── test_embeddings.py
│   └── test_excel.py
└── conftest.py
```

## 📈 Performance Considerations

- **Connection Pooling**: Database connections are managed efficiently
- **Lazy Loading**: Services are initialized only when needed
- **Memory Management**: Temporary files are cleaned up automatically
- **Request Monitoring**: Slow requests are logged for optimization

## 🔒 Security

- **Environment Variables**: Sensitive data stored in environment variables
- **Input Validation**: Pydantic models validate all inputs
- **Error Handling**: No sensitive information leaked in error responses
- **CORS Configuration**: Properly configured for production use

## 🚀 Migration from Old Structure

The refactored application maintains the same API endpoints, so existing clients should work without changes. The main differences are:

1. **Modular Structure**: Code is organized into logical modules
2. **Better Error Handling**: More specific error responses
3. **Enhanced Logging**: Comprehensive logging throughout the application
4. **Configuration Management**: Centralized settings management
5. **Production Features**: Health checks, middleware, monitoring

## 📝 Development

### Adding New Features
1. **Models**: Add new Pydantic models to `app/models/schemas.py`
2. **Services**: Create new services in `app/services/`
3. **Routes**: Add new API routes in `app/api/`
4. **Configuration**: Add new settings to `app/core/config.py`

### Code Style
- Follow PEP 8 guidelines
- Use type hints throughout
- Add docstrings to all functions and classes
- Keep functions focused and single-purpose

This refactored structure provides a solid foundation for scaling the application and maintaining it in production environments. 