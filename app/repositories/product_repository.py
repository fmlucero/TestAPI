import json
from pathlib import Path
from typing import List
from app.models.product import Product

class ProductRepository:
    def __init__(self, filepath: str = "app/data/products.json"):
        self.filepath =  Path(filepath)
    
    def get_all(self) -> List[Product]:
        raw = json.loads(self.filepath.read_text())
        return [Product(**item) for item in raw]