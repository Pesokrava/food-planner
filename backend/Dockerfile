# Stage 1: Build the frontend
FROM node:20-alpine as frontend-builder

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

# Stage 2: Build the backend
FROM python:3.13-slim-buster

WORKDIR /app

# Install uv
RUN pip install uv

# Copy backend dependencies and install them
COPY backend/pyproject.toml ./
RUN uv pip install --system --no-deps .

# Copy backend source code
COPY backend/ ./backend/

# Copy built frontend assets from the frontend-builder stage
COPY --from=frontend-builder /app/frontend/dist ./backend/static

EXPOSE 8000

CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
