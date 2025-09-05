from fastapi import FastAPI

app = FastAPI(title="Cafe Cata Platform", version="1.0.0")

@app.get("/")
def read_root():
    return {"message": "Bienvenido a la plataforma de cata de café. Selecciona tu idioma y continúa al Dashboard."}
