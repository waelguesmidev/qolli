from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pymongo.errors import DuplicateKeyError
from ..db import db
from ..schemas import LoginIn, RegisterIn
from ..security import create_token, current_user, hash_password, verify_password
from ..utils import clean

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", status_code=201)
async def register(body: RegisterIn):
    is_pro = body.role == "professional"
    if is_pro and not body.photo:
        raise HTTPException(422, "A photo is required for professionals")
    doc = {
        "name": body.name.strip(), "email": body.email.lower(), "role": body.role, "city": body.city,
        "active": True, "photo": body.photo if is_pro else None,
        "approval": "pending" if is_pro else "approved",
        "password_hash": hash_password(body.password), "created": datetime.now(timezone.utc),
    }
    try:
        res = await db.users.insert_one(doc)
    except DuplicateKeyError:
        raise HTTPException(409, "Email already used")
    if is_pro:
        return {"status": "pending"}
    return {"token": create_token(str(res.inserted_id), body.role), "user": clean({**doc, "_id": res.inserted_id})}


@router.post("/login")
async def login(body: LoginIn):
    u = await db.users.find_one({"email": body.email.lower()})
    if not u or not verify_password(body.password, u["password_hash"]):
        raise HTTPException(401, "Invalid email or password")
    if not u.get("active"):
        raise HTTPException(403, "disabled")
    if u.get("approval", "approved") != "approved":
        raise HTTPException(403, u["approval"])
    return {"token": create_token(str(u["_id"]), u["role"]), "user": clean(u)}


@router.get("/me")
async def me(user=Depends(current_user)):
    return user
