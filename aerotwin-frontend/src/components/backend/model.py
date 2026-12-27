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

model = PINN()
test_input = torch.tensor([[0.5, 0.5, 0.5, 5.0]])
temperature = model(test_input)
print("Predicted Temperature:", temperature.item())
