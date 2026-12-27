import torch
import os
from model import PINN

model = PINN()
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
alpha = 0.01

def physics_loss(model):
    N = 2000
    x = torch.rand(N, 1, requires_grad=True)
    y = torch.rand(N, 1, requires_grad=True)
    z = torch.rand(N, 1, requires_grad=True) * 0.2
    t = torch.rand(N, 1, requires_grad=True) * 10
    points = torch.cat([x, y, z, t], dim=1)
    T = model(points)
    grads = torch.autograd.grad(T, [x, y, z, t], grad_outputs=torch.ones_like(T), create_graph=True)
    Tx, Ty, Tz, Tt = grads
    Txx = torch.autograd.grad(Tx, x, grad_outputs=torch.ones_like(Tx), create_graph=True)[0]
    Tyy = torch.autograd.grad(Ty, y, grad_outputs=torch.ones_like(Ty), create_graph=True)[0]
    Tzz = torch.autograd.grad(Tz, z, grad_outputs=torch.ones_like(Tz), create_graph=True)[0]
    residual = Tt - alpha * (Txx + Tyy + Tzz)
    return torch.mean(residual ** 2)

def initial_loss(model):
    N = 1000
    x = torch.rand(N, 1)
    y = torch.rand(N, 1)
    z = torch.rand(N, 1) * 0.2
    t = torch.zeros(N, 1)
    T = model(torch.cat([x, y, z, t], dim=1))
    return torch.mean((T - 25.0) ** 2)

def boundary_loss(model):
    N = 1000
    x = torch.rand(N, 1)
    y = torch.rand(N, 1)
    z = torch.zeros(N, 1)
    t = torch.rand(N, 1) * 10
    T = model(torch.cat([x, y, z, t], dim=1))
    return torch.mean((T - 80.0) ** 2)

for epoch in range(3000):
    optimizer.zero_grad()
    loss = physics_loss(model) + initial_loss(model) + boundary_loss(model)
    loss.backward()
    optimizer.step()
    if epoch % 200 == 0:
        print(epoch, loss.item())

save_path = os.path.join(os.path.dirname(__file__), "pinn_model.pt")
torch.save(model.state_dict(), save_path)
print("Model saved")
