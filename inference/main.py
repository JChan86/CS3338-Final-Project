"""Infrastructure-only FastAPI inference placeholder; NO solar segmentation model."""
from pathlib import Path
import json
import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="SFS component-flow demonstration")
UPLOAD_DIR = Path(os.environ.get("UPLOAD_DIR", "/app/uploads"))

class InspectRequest(BaseModel):
    filename: str

@app.get("/health")
def health():
    return {"service": "Python/FastAPI inference placeholder", "status": "ok", "model_loaded": False}

@app.post("/inspect-placeholder")
def inspect_placeholder(req: InspectRequest):
    # This endpoint reads only the known demo marker; it NEVER performs solar inference.
    if req.filename != "flow-check.json":
        raise HTTPException(status_code=400, detail="Only the flow-check marker is supported")
    file_path = UPLOAD_DIR / req.filename
    if not file_path.is_file():
        raise HTTPException(status_code=404, detail="Shared demo marker not found")
    marker = json.loads(file_path.read_text(encoding="utf-8"))
    return {
        "service": "Python/FastAPI inference placeholder",
        "file_read": marker.get("source") == "express-gateway",
        "model_loaded": False,
        "segmentation_implemented": False,
        "prediction": None,
    }
