from enum import Enum


class Role(str, Enum):
    SUPER_ADMIN = "super_admin"
    ORGANIZATION_ADMIN = "organization_admin"
    PROJECT_ADMIN = "project_admin"
    EDITOR = "editor"
    VIEWER = "viewer"


class Permission(str, Enum):
    CREATE_ORGANIZATION = "create_organization"
    DELETE_ORGANIZATION = "delete_organization"
    CREATE_PROJECT = "create_project"
    DELETE_PROJECT = "delete_project"
    INVITE_USERS = "invite_users"
    MANAGE_ROLES = "manage_roles"
    CREATE_LAYER = "create_layer"
    DELETE_LAYER = "delete_layer"
    EDIT_LAYER = "edit_layer"
    EDIT_LAYER_SCHEMA = "edit_layer_schema"
    EDIT_LAYER_STYLE = "edit_layer_style"
    IMPORT_DATA = "import_data"
    EXPORT_DATA = "export_data"
    CREATE_FEATURE = "create_feature"
    EDIT_GEOMETRY = "edit_geometry"
    EDIT_ATTRIBUTES = "edit_attributes"
    DELETE_FEATURE = "delete_feature"
    MANAGE_ATTACHMENTS = "manage_attachments"


ROLE_PERMISSIONS: dict[Role, set[Permission]] = {
    Role.SUPER_ADMIN: set(Permission),
    Role.ORGANIZATION_ADMIN: {
        Permission.CREATE_PROJECT,
        Permission.DELETE_PROJECT,
        Permission.INVITE_USERS,
        Permission.MANAGE_ROLES,
        Permission.CREATE_LAYER,
        Permission.DELETE_LAYER,
        Permission.EDIT_LAYER,
        Permission.EDIT_LAYER_SCHEMA,
        Permission.EDIT_LAYER_STYLE,
        Permission.IMPORT_DATA,
        Permission.EXPORT_DATA,
        Permission.CREATE_FEATURE,
        Permission.EDIT_GEOMETRY,
        Permission.EDIT_ATTRIBUTES,
        Permission.DELETE_FEATURE,
        Permission.MANAGE_ATTACHMENTS,
    },
    Role.PROJECT_ADMIN: {
        Permission.CREATE_LAYER,
        Permission.EDIT_LAYER,
        Permission.EDIT_LAYER_SCHEMA,
        Permission.EDIT_LAYER_STYLE,
        Permission.IMPORT_DATA,
        Permission.EXPORT_DATA,
        Permission.CREATE_FEATURE,
        Permission.EDIT_GEOMETRY,
        Permission.EDIT_ATTRIBUTES,
        Permission.DELETE_FEATURE,
        Permission.MANAGE_ATTACHMENTS,
    },
    Role.EDITOR: {
        Permission.CREATE_FEATURE,
        Permission.EDIT_GEOMETRY,
        Permission.EDIT_ATTRIBUTES,
        Permission.DELETE_FEATURE,
    },
    Role.VIEWER: set(),
}


def has_permission(role: Role | str, permission: Permission | str) -> bool:
    normalized_role = role if isinstance(role, Role) else Role(role)
    normalized_permission = permission if isinstance(permission, Permission) else Permission(permission)
    return normalized_permission in ROLE_PERMISSIONS.get(normalized_role, set())
