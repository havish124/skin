#!/bin/bash

# Skincare E-Commerce Deployment Script
# This script deploys the application to production

set -e  # Exit on any error

echo "🚀 Starting Skincare E-Commerce deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="skincare-ecommerce"
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

echo -e "${YELLOW}📋 Configuration:${NC}"
echo "Project: $PROJECT_NAME"
echo "Timestamp: $TIMESTAMP"
echo ""

# Function to print status
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if .env.production exists
if [ ! -f .env.production ]; then
    print_error ".env.production file not found. Please create it from .env.production.example"
    exit 1
fi

print_status "Docker and Docker Compose found"

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p $BACKUP_DIR
mkdir -p uploads
mkdir -p logs
mkdir -p nginx/ssl
print_status "Directories created"

# Backup database if it exists
if docker ps | grep -q skincare_db; then
    echo "💾 Backing up database..."
    docker exec skincare_db pg_dump -U postgres skincare_db > "$BACKUP_DIR/backup_$TIMESTAMP.sql"
    print_status "Database backed up"
fi

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose down
print_status "Containers stopped"

# Build and start new containers
echo "🔨 Building and starting containers..."
docker-compose -f docker-compose.yml --env-file .env.production up --build -d
print_status "Containers built and started"

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run database migrations
echo "🗄️ Running database migrations..."
docker-compose exec app npm run db:migrate
print_status "Database migrations completed"

# Seed database if needed (optional)
if [ "$1" = "--seed" ]; then
    echo "🌱 Seeding database..."
    docker-compose exec app npm run db:seed
    print_status "Database seeded"
fi

# Check application health
echo "🏥 Checking application health..."
sleep 5

if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    print_status "Application is healthy"
else
    print_error "Application health check failed"
    echo "Checking logs..."
    docker-compose logs app
    exit 1
fi

# Set up SSL certificates (Let's Encrypt or self-signed)
if [ ! -f nginx/ssl/cert.pem ]; then
    echo "🔐 Setting up SSL certificates..."
    
    # For development, create self-signed certificates
    # In production, use Let's Encrypt or your own certificates
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout nginx/ssl/key.pem \
        -out nginx/ssl/cert.pem \
        -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
    
    print_status "SSL certificates created (self-signed for development)"
fi

# Restart Nginx to apply SSL
echo "🔄 Restarting Nginx..."
docker-compose restart nginx
print_status "Nginx restarted"

# Show running containers
echo "📦 Running containers:"
docker-compose ps

echo ""
print_status "Deployment completed successfully!"
echo ""
echo -e "${GREEN}🌐 Your application is now available at:${NC}"
echo "   HTTP: http://localhost"
echo "   HTTPS: https://localhost"
echo "   API: http://localhost:3001"
echo ""
echo -e "${YELLOW}📝 Next steps:${NC}"
echo "1. Configure your domain name in nginx/nginx.conf"
echo "2. Set up production SSL certificates (Let's Encrypt recommended)"
echo "3. Configure your payment provider webhooks"
echo "4. Set up monitoring and backups"
echo ""
echo -e "${YELLOW}🔧 Useful commands:${NC}"
echo "View logs: docker-compose logs -f"
echo "Stop app: docker-compose down"
echo "Restart app: docker-compose restart"
echo "Access database: docker-compose exec db psql -U postgres -d skincare_db"
