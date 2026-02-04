# Deployment Guide

This guide will help you deploy your Skincare E-Commerce application to production.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Domain name configured
- SSL certificates (or use Let's Encrypt)
- Production database credentials
- Payment provider accounts (Stripe, PayPal)

### 1. Environment Setup

Copy the production environment template:
```bash
cp .env.production .env.production.local
```

Edit `.env.production.local` with your production values:
- Database credentials
- JWT secrets
- Payment provider keys
- Email service credentials
- Domain name

### 2. SSL Certificates

#### Option A: Let's Encrypt (Recommended)
```bash
# Install certbot
sudo apt-get update
sudo apt-get install certbot

# Generate certificates
sudo certbot certonly --standalone -d yourdomain.com

# Copy certificates to nginx/ssl/
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem nginx/ssl/cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem nginx/ssl/key.pem
```

#### Option B: Self-Signed (Development Only)
```bash
# The deployment script will create self-signed certificates automatically
# For production, use proper certificates
```

### 3. Deploy

Run the deployment script:
```bash
./deploy.sh
```

For seeding initial data:
```bash
./deploy.sh --seed
```

## 🏗️ Architecture

### Container Setup
- **nginx**: Reverse proxy, SSL termination, static file serving
- **app**: Node.js application server
- **db**: PostgreSQL database
- **redis**: Caching and session storage

### Security Features
- SSL/TLS encryption
- Rate limiting
- Security headers
- Non-root user execution
- Health checks

## 🌐 Domain Configuration

### Nginx Configuration
Update `nginx/nginx.conf`:
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    # ... rest of configuration
}
```

### DNS Records
```
A     yourdomain.com      -> YOUR_SERVER_IP
A     www.yourdomain.com  -> YOUR_SERVER_IP
```

## 💾 Database Management

### Backups
Automatic backups are created during deployment:
```bash
# Manual backup
docker exec skincare_db pg_dump -U postgres skincare_db > backup_$(date +%Y%m%d).sql

# Restore backup
docker exec -i skincare_db psql -U postgres skincare_db < backup_20231201.sql
```

### Migrations
Migrations run automatically during deployment:
```bash
# Manual migration
docker-compose exec app npm run db:migrate
```

## 🔧 Maintenance

### Logs
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f app
docker-compose logs -f nginx
docker-compose logs -f db
```

### Updates
```bash
# Pull latest changes
git pull origin main

# Redeploy
./deploy.sh
```

### Scaling
```bash
# Scale application
docker-compose up -d --scale app=3

# Update nginx upstream configuration for load balancing
```

## 📊 Monitoring

### Health Checks
- Application: `GET /health`
- Database: PostgreSQL health check
- Redis: Redis ping

### Metrics to Monitor
- Response times
- Error rates
- Database connections
- Memory usage
- Disk space

## 🔐 Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets
- [ ] Configure SSL certificates
- [ ] Set up firewall rules
- [ ] Enable rate limiting
- [ ] Configure security headers
- [ ] Set up monitoring
- [ ] Regular backups
- [ ] Update dependencies

## 🚨 Troubleshooting

### Common Issues

#### Application won't start
```bash
# Check logs
docker-compose logs app

# Check configuration
docker-compose config
```

#### Database connection issues
```bash
# Check database status
docker-compose exec db pg_isready

# Test connection
docker-compose exec app npm run db:test
```

#### SSL certificate issues
```bash
# Check certificate validity
openssl x509 -in nginx/ssl/cert.pem -text -noout

# Test SSL configuration
nginx -t
```

#### Performance issues
```bash
# Check resource usage
docker stats

# Optimize database
docker-compose exec db psql -U postgres -d skincare_db -c "ANALYZE;"
```

## 🔄 CI/CD Pipeline

The GitHub Actions workflow automatically:
1. Runs tests on every push
2. Builds Docker image
3. Deploys to production on main branch merge
4. Sends deployment notifications

### Required Secrets
Set these in GitHub repository settings:
- `PRODUCTION_HOST`: Server IP/hostname
- `PRODUCTION_USER`: SSH username
- `PRODUCTION_SSH_KEY`: SSH private key
- `SLACK_WEBHOOK`: Slack notifications (optional)

## 📱 Post-Deployment

### Payment Provider Setup
1. Update webhook URLs in Stripe/PayPal dashboards
2. Test payment flows
3. Configure webhooks for order status updates

### Email Configuration
1. Set up email service (SendGrid, AWS SES)
2. Configure email templates
3. Test transactional emails

### Analytics
1. Set up Google Analytics
2. Configure conversion tracking
3. Set up error monitoring (Sentry)

## 🆘 Support

For deployment issues:
1. Check logs: `docker-compose logs`
2. Verify environment variables
3. Test database connectivity
4. Check SSL certificates
5. Review security group rules

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Nginx Configuration](https://nginx.org/en/docs/)
- [PostgreSQL Administration](https://www.postgresql.org/docs/)
- [Let's Encrypt Certificates](https://letsencrypt.org/)
