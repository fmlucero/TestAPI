import json
import pytest
from app.repositories.product_repository import ProductRepository
from pathlib import Path

@pytest.fixture
def tmp_products_file(tmp_path):
    data = [
        {"id": 1, "name": "PCTEST", "price": 990000, "stock":15},
        {"id": 2, "name": "Mouse TEST", "price": 35000, "stock":28}
    ]
    file = tmp_path / "product.json"
    file.write_text(json.dumps(data))
    return file

def test_get_all_return_products(tmp_products_file):
    repo = ProductRepository(filepath=str(tmp_products_file))
    products =  repo.get_all()
    assert len(products) == 2
    assert products[0].name == "PCTEST"
    assert products[1].price == 35000

