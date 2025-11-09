# Use official Python runtime as base image
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Copy solution file
COPY solution.py .

# Ensure Python output is unbuffered for proper stdout handling
ENV PYTHONUNBUFFERED=1

# Run the solution script
CMD ["python", "solution.py"]

