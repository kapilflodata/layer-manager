# RBAC Matrix

| Role | Key capabilities |
| --- | --- |
| Super Admin | Full platform administration |
| Organization Admin | Manage organization, projects, roles, and layers |
| Project Admin | Create/edit/delete layers, manage imports, exports, and feature operations |
| Editor | Create and edit geometry/attributes |
| Viewer | Read-only access |

Permissions are enforced centrally in [backend/app/permissions/rbac.py](../backend/app/permissions/rbac.py).
