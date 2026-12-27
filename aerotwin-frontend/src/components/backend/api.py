import os
import torch
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import PINN

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = PINN()
model_path = os.path.join(os.path.dirname(__file__), "pinn_model.pt")
model.load_state_dict(torch.load(model_path))
model.eval()

class InputData(BaseModel):
    x: float
    y: float
    z: float
    t: float

@app.get("/")
def home():
    return {"message": "AeroTwin PINN API running"}

@app.post("/predict")
def predict(data: InputData):
    test_input = torch.tensor([[data.x, data.y, data.z, data.t]])
    with torch.no_grad():
        temperature = model(test_input)
    return {"temperature": round(temperature.item(), 2)}
