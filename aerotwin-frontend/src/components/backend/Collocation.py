import torch

torch.manual_seed(0)

N = 5000
x = torch.rand(N, 1)
y = torch.rand(N, 1)
z = torch.rand(N, 1) * 0.2
t = torch.rand(N, 1) * 10

points = torch.cat([x, y, z, t], dim=1)
points.requires_grad_(True)

torch.save(points, "collocation_points.pt")
print("Collocation points shape:", points.shape)
print("First 5 points:")
print(points[:5])