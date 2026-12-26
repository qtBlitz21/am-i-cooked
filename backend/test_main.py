"""Automatic checks for the backend. Run with: python -m pytest"""

import joblib
import pandas as pd
import pytest
from fastapi.testclient import TestClient

import main

client = TestClient(main.app)
GOOD = {"study_hours": 6, "attendance_percent": 90, "previous_score": 75, "sleep_hours": 8}


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "model_loaded": True}


def test_matches_notebook():
    # 84.89 is the value printed by the original Jupyter notebook.
    score = client.post("/predict", json=GOOD).json()["predicted_score"]
    assert score == pytest.approx(84.89)


@pytest.mark.parametrize(
    "values", [(0, 0, 0, 0), (24, 100, 100, 24), (2, 55, 40, 5), (5, 55, 40, 5), (3.7, 81.5, 66, 6.2)]
)
def test_matches_model_directly(values):
    direct = joblib.load(main.MODEL_PATH).predict(pd.DataFrame([values], columns=main.FEATURES))[0]
    response = client.post("/predict", json=dict(zip(main.FEATURES, values)))
    assert response.json()["predicted_score"] == pytest.approx(direct)


def test_order_of_inputs_does_not_matter():
    shuffled = dict(reversed(GOOD.items()))
    assert client.post("/predict", json=shuffled).json() == client.post("/predict", json=GOOD).json()


@pytest.mark.parametrize("field", main.FEATURES)
@pytest.mark.parametrize("bad", [-1, 101, "6", None, True])
def test_bad_values_are_rejected(field, bad):
    response = client.post("/predict", json={**GOOD, field: bad})
    assert response.status_code == 422
    assert response.json()["fields"] == [field]


@pytest.mark.parametrize("field", main.FEATURES)
def test_missing_values_are_rejected(field):
    body = {k: v for k, v in GOOD.items() if k != field}
    assert client.post("/predict", json=body).status_code == 422


def test_nan_and_broken_json_are_rejected():
    headers = {"Content-Type": "application/json"}
    nan = '{"study_hours": NaN, "attendance_percent": 90, "previous_score": 75, "sleep_hours": 8}'
    assert client.post("/predict", content=nan, headers=headers).status_code == 422
    assert client.post("/predict", content="{oops", headers=headers).status_code == 422


def test_missing_model_is_handled(monkeypatch):
    monkeypatch.setattr(main, "model", None)
    assert client.get("/health").status_code == 503
    assert client.post("/predict", json=GOOD).status_code == 503


def test_model_crash_hides_details(monkeypatch):
    class Broken:
        def predict(self, _):
            raise RuntimeError("secret detail")

    monkeypatch.setattr(main, "model", Broken())
    response = client.post("/predict", json=GOOD)
    assert response.status_code == 500
    assert "secret" not in response.text
