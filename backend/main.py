from fastapi import FastAPI        # The web framework that handles requests

app = FastAPI()                    # Creates the application

@app.get("/health")                # Runs when someone visits /health with a GET request
def health():
    return {"status": "ok"}        # FastAPI converts this dictionary to JSON automatically