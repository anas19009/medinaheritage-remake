# Docker Deployment

This project can be deployed on Docker. A `Dockerfile` is not included but can be easily created.

## Quick Docker Deployment

1. **Create Dockerfile** in project root:
```dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy files
COPY package*.json ./
COPY .output .output
COPY public public

# Install only production dependencies
RUN npm install --omit=dev

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
```

2. **Build image**:
```bash
npm run build
docker build -t medina-heritage:latest .
```

3. **Run container**:
```bash
docker run -d -p 3000:3000 --name medina-heritage medina-heritage:latest
```

4. **Stop container**:
```bash
docker stop medina-heritage
docker rm medina-heritage
```

## Docker Compose (for development/testing)

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

## Image Size Optimization

The Docker image will be ~250-300 MB including Node and all dependencies. This is normal for Node.js applications with image assets.

To minimize image size:
- Use `node:20-alpine` (not `node:20`)
- Run `npm install --omit=dev` (excludes dev dependencies)
- Consider multi-stage builds for further optimization
