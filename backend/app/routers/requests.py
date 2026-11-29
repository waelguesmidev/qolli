from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from ..db import db
from ..schemas import RequestIn, StatusIn
from ..security import current_user, require
from ..utils import clean, oid

router = APIRouter(prefix="/requests", tags=["requests"])


@router.post("", status_code=201)
async def create(body: RequestIn, user=Depends(require("client"))):
    doc = {"client_id": user["id"], "client": user["name"], "service": body.service, "date": body.date,
           "status": "pending", "created": datetime.now(timezone.utc)}
    res = await db.requests.insert_one(doc)
    return clean({**doc, "_id": res.inserted_id})


@router.get("")
async def list_requests(user=Depends(current_user)):
    f = {"client_id": user["id"]} if user["role"] == "client" else {}
    return [clean(r) async for r in db.requests.find(f).sort("created", -1).limit(500)]


@router.patch("/{req_id}/status")
async def set_status(req_id: str, body: StatusIn, user=Depends(current_user)):
    r = await db.requests.find_one({"_id": oid(req_id)})
    if not r:
        raise HTTPException(404, "Not found")
    if user["role"] == "client":
        if body.status != "cancelled" or r["client_id"] != user["id"] or r["status"] != "pending":
            raise HTTPException(403, "Forbidden")
    elif body.status == "cancelled":
        raise HTTPException(403, "Only the client can cancel")
    r = await db.requests.find_one_and_update({"_id": r["_id"]}, {"$set": {"status": body.status}}, return_document=True)
    return clean(r)
