import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from prometheus_fastapi_instrumentator import Instrumentator
from .db import db
from .routers import auth, orders, pro_applications, rentals, requests, users
from .security import hash_password


@asynccontextmanager
async def lifespan(app: FastAPI):
    await db.users.create_index("email", unique=True)
    await db.rentals.create_index("listing_id")
    email, pwd = os.getenv("ADMIN_EMAIL"), os.getenv("ADMIN_PASSWORD")
    if email and pwd and not await db.users.find_one({"role": "admin"}):
        await db.users.insert_one({
            "name": "Admin QOLLI", "email": email.lower(), "role": "admin", "city": "Tunis", "active": True,
            "approval": "approved", "password_hash": hash_password(pwd), "created": datetime.now(timezone.utc)})
    yield


app = FastAPI(title="QOLLI API", version="0.1.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")],
    allow_methods=["*"], allow_headers=["*"],
)
for r in (auth, users, requests, orders, rentals, pro_applications):
    app.include_router(r.router)

Instrumentator().instrument(app).expose(app)


@app.get("/health", tags=["meta"])
async def health():
    return {"status": "ok"}
