import torch
from model import PINN

torch.manual_seed(0)
model = PINN()
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
alpha = 0.01

def physics_loss(model):
    N = 5000
    x = torch.rand(N, 1, requires_grad=True)
    y = torch.rand(N, 1, requires_grad=True)
    z = torch.rand(N, 1, requires_grad=True) * 0.2
    t = torch.rand(N, 1, requires_grad=True) * 10
    points = torch.cat([x, y, z, t], dim=1)

    T = model(points)
    grads = torch.autograd.grad(T, points, torch.ones_like(T), create_graph=True)[0]
    dT_dx, dT_dy, dT_dz, dT_dt = grads[:, 0:1], grads[:, 1:2], grads[:, 2:3], grads[:, 3:4]

    d2T_dx2 = torch.autograd.grad(dT_dx, points, torch.ones_like(dT_dx), create_graph=True)[0][:, 0:1]
    d2T_dy2 = torch.autograd.grad(dT_dy, points, torch.ones_like(dT_dy), create_graph=True)[0][:, 1:2]
    d2T_dz2 = torch.autograd.grad(dT_dz, points, torch.ones_like(dT_dz), create_graph=True)[0][:, 2:3]

    residual = dT_dt - alpha * (d2T_dx2 + d2T_dy2 + d2T_dz2)
    return torch.mean(residual ** 2)

for epoch in range(2001):
    optimizer.zero_grad()
    loss = physics_loss(model)
    loss.backward()
    optimizer.step()
    if epoch % 200 == 0:
        print(f"Epoch {epoch}, Physics Loss: {loss.item():.6f}")

torch.save(model.state_dict(), "pinn_model.pt")
print("Training finished. Model saved.")
