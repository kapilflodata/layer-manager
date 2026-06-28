from app.permissions.rbac import Permission, Role, has_permission


def test_editor_can_edit_geometry() -> None:
    assert has_permission(Role.EDITOR, Permission.EDIT_GEOMETRY) is True


def test_viewer_cannot_create_features() -> None:
    assert has_permission(Role.VIEWER, Permission.CREATE_FEATURE) is False
