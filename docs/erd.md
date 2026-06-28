# ER Diagram

```mermaid
egraph TD
  users --> organizations
  organizations --> projects
  projects --> layers
  layers --> features
  features --> attachments
  projects --> project_users
  users --> project_users
```
