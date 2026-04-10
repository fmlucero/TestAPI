from fastapi import FastAPI
from repositories.product_repository import ProductRepository

app = FastAPI()
repo = ProductRepository()


@app.get("/products")
def list_products():
    return repo.get_all()