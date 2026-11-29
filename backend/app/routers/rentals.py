from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from ..db import db
from ..schemas import RentalIn
from ..security import require
from ..utils import clean

router = APIRouter(prefix="/rentals", tags=["rentals"])


@router.get("/availability/{listing_id}")
async def availability(listing_id: str):
    return [{"start": r["start"], "end": r["end"]} async for r in db.rentals.find({"listing_id": listing_id})]


@router.post("", status_code=201)
async def create(body: RentalIn, user=Depends(require("client"))):
    if body.end <= body.start:
        raise HTTPException(422, "End date must be after start date")
    clash = await db.rentals.find_one({"listing_id": body.listing_id, "start": {"$lt": body.end}, "end": {"$gt": body.start}})
    if clash:
        raise HTTPException(409, "Not available on these dates")
    doc = {**body.model_dump(), "client_id": user["id"], "status": "pending", "created": datetime.now(timezone.utc)}
    res = await db.rentals.insert_one(doc)
    return clean({**doc, "_id": res.inserted_id})
