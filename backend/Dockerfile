FROM python:3.11-slim
# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV POETRY_VERSION=1.7.1
ENV POETRY_VIRTUALENVS_CREATE=false
# Set work directory
WORKDIR /app
# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*
# Install poetry
RUN pip install "poetry==$POETRY_VERSION"
# Copy poetry files
COPY pyproject.toml poetry.lock* /app/
# Install dependencies
RUN poetry install --no-interaction --no-ansi --no-root
# Copy project
COPY . /app/
# Expose port
EXPOSE 8000
# Start server
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]