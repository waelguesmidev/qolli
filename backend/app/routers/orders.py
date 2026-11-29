from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from ..db import db
from ..schemas import OrderIn
from ..security import current_user, require
from ..utils import clean

router = APIRouter(prefix="/orders", tags=["orders"])
DELIVERY_FEE = 5


@router.post("", status_code=201)
async def create(body: OrderIn, user=Depends(require("client"))):
    lines = [l.model_dump() for l in body.lines]
    subtotal = sum(l["qty"] * l["price"] for l in lines)
    total = subtotal + (DELIVERY_FEE if body.mode == "delivery" else 0)
    doc = {"client_id": user["id"], "client": user["name"], "restaurant": body.restaurant, "lines": lines,
           "mode": body.mode, "total": total, "status": "pending", "created": datetime.now(timezone.utc)}
    res = await db.orders.insert_one(doc)
    return clean({**doc, "_id": res.inserted_id})


@router.get("")
async def list_orders(user=Depends(current_user)):
    f = {"client_id": user["id"]} if user["role"] == "client" else {}
    return [clean(o) async for o in db.orders.find(f).sort("created", -1).limit(500)]
