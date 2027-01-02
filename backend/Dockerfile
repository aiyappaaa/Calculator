FROM python:3.12-slim                                # Small Python base image for Linux
WORKDIR /app                                         # All following commands run in /app
COPY requirements.txt .                              # Copy the package list first (better caching)
RUN pip install --no-cache-dir -r requirements.txt   # Install packages inside the image
COPY . .                                             # Copy the rest of the backend code
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]  # Start the API