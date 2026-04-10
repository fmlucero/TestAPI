from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.repositories.product_repository import ProductRepository

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
repo = ProductRepository()


@app.get("/products")
def list_products():
    return repo.get_all()