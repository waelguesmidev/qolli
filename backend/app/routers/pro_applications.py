from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from ..db import db
from ..schemas import ProApplicationIn
from ..security import require
from ..utils import clean

router = APIRouter(prefix="/pro-applications", tags=["pro applications"])


@router.post("", status_code=201)
async def create(body: ProApplicationIn):
    doc = {**body.model_dump(), "created": datetime.now(timezone.utc)}
    res = await db.pro_applications.insert_one(doc)
    return clean({**doc, "_id": res.inserted_id})


@router.get("", dependencies=[Depends(require("admin"))])
async def list_all():
    return [clean(a) async for a in db.pro_applications.find().sort("created", -1).limit(500)]
