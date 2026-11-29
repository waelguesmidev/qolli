import re
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pymongo.errors import DuplicateKeyError
from ..db import db
from ..schemas import UserIn, UserPatch
from ..security import hash_password, require
from ..utils import clean, oid

router = APIRouter(prefix="/users", tags=["admin: users"], dependencies=[Depends(require("admin"))])


@router.get("")
async def list_users(q: str = "", role: str = ""):
    f: dict = {}
    if role:
        f["role"] = role
    if q:
        rx = {"$regex": re.escape(q), "$options": "i"}
        f["$or"] = [{"name": rx}, {"email": rx}]
    return [clean(u) async for u in db.users.find(f).sort("created", -1).limit(500)]


@router.get("/pending-professionals")
async def pending():
    return [clean(u) async for u in db.users.find({"role": "professional", "approval": "pending"})]


@router.post("", status_code=201)
async def create(body: UserIn):
    doc = {"name": body.name.strip(), "email": body.email.lower(), "role": body.role, "city": body.city,
           "active": True, "approval": "approved", "password_hash": hash_password(body.password),
           "created": datetime.now(timezone.utc)}
    try:
        res = await db.users.insert_one(doc)
    except DuplicateKeyError:
        raise HTTPException(409, "Email already used")
    return clean({**doc, "_id": res.inserted_id})


@router.patch("/{user_id}")
async def update(user_id: str, body: UserPatch, me=Depends(require("admin"))):
    changes = body.model_dump(exclude_none=True)
    if "email" in changes:
        changes["email"] = changes["email"].lower()
    if user_id == me["id"] and (changes.get("active") is False or changes.get("role") not in (None, "admin")):
        raise HTTPException(400, "You cannot disable or demote your own account")
    try:
        res = await db.users.find_one_and_update({"_id": oid(user_id)}, {"$set": changes}, return_document=True)
    except DuplicateKeyError:
        raise HTTPException(409, "Email already used")
    if not res:
        raise HTTPException(404, "Not found")
    return clean(res)


@router.delete("/{user_id}", status_code=204)
async def delete(user_id: str, me=Depends(require("admin"))):
    if user_id == me["id"]:
        raise HTTPException(400, "You cannot delete your own account")
    res = await db.users.delete_one({"_id": oid(user_id)})
    if not res.deleted_count:
        raise HTTPException(404, "Not found")


async def _decide(user_id: str, approval: str):
    res = await db.users.find_one_and_update(
        {"_id": oid(user_id), "role": "professional"}, {"$set": {"approval": approval}}, return_document=True)
    if not res:
        raise HTTPException(404, "Not found")
    return clean(res)


@router.post("/{user_id}/approve")
async def approve(user_id: str):
    return await _decide(user_id, "approved")


@router.post("/{user_id}/reject")
async def reject(user_id: str):
    return await _decide(user_id, "rejected")
