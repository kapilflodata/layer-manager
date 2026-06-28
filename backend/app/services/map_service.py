class MapAdapterService:
    def __init__(self, engine: str = "leaflet") -> None:
        self.engine = engine

    def render_payload(self, layer_ids: list[int]) -> dict[str, object]:
        return {"engine": self.engine, "layers": layer_ids}
