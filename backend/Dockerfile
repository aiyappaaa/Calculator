# Small Python base image for Linux
FROM python:3.12-slim

# All following commands run inside /app
WORKDIR /app

# Copy the package list first so Docker can cache the install step
COPY requirements.txt .

# Install packages inside the image
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend code
COPY . .

# Start the API, listening on all interfaces inside the container
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]