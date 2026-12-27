import torch
import torch.nn as nn

class PINN(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(4, 64),
            nn.Tanh(),
            nn.Linear(64, 64),
            nn.Tanh(),
            nn.Linear(64, 1)
        )

    def forward(self, x):
        return self.net(x)

import os

model = PINN()
model_path = os.path.join(os.path.dirname(__file__), "pinn_model.pt")
model.load_state_dict(torch.load(model_path))
model.eval()

test_input = torch.tensor([[0.5, 0.5, 0.1, 5.0]])
with torch.no_grad():
    temperature = model(test_input)
print("Predicted Temperature:", temperature.item())