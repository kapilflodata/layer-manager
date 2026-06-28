class AIAnalysisService:
    def boundary_validation(self, geometry: object) -> dict[str, object]:
        return {"status": "ok", "message": "Boundary validation workflow ready"}

    def duplicate_detection(self, features: list[dict]) -> list[dict]:
        return []

    def land_classification(self, geometry: object) -> dict[str, object]:
        return {"classification": "unknown"}
