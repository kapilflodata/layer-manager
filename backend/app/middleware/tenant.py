from fastapi import Request


class TenantMiddleware:
    def __init__(self, app) -> None:
        self.app = app

    async def __call__(self, scope, receive, send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        request = Request(scope, receive)
        scope.setdefault("tenant_id", request.headers.get("x-tenant-id", "default"))
        await self.app(scope, receive, send)
