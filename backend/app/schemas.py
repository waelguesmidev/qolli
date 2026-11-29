from typing import Literal
from pydantic import BaseModel, EmailStr, Field

Date = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")


class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: Literal["client", "professional"]
    city: str = Field(max_length=60)
    photo: str | None = Field(default=None, max_length=300_000)


class LoginIn(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=1, max_length=128)

class UserIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: Literal["client", "professional", "admin"]
    city: str = Field(max_length=60)


class UserPatch(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=80)
    email: EmailStr | None = None
    role: Literal["client", "professional", "admin"] | None = None
    city: str | None = Field(default=None, max_length=60)
    active: bool | None = None


class RequestIn(BaseModel):
    service: str = Field(min_length=2, max_length=200)
    date: str = Field(min_length=4, max_length=40)


class StatusIn(BaseModel):
    status: Literal["accepted", "rejected", "cancelled"]


class OrderLine(BaseModel):
    name: str = Field(max_length=120)
    qty: int = Field(ge=1, le=50)
    price: float = Field(ge=0, le=10_000)


class OrderIn(BaseModel):
    restaurant: str = Field(max_length=120)
    lines: list[OrderLine] = Field(min_length=1, max_length=40)
    mode: Literal["pickup", "delivery"]


class RentalIn(BaseModel):
    listing_id: str = Field(max_length=40)
    start: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    end: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")


class ProApplicationIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    business: str = Field(min_length=2, max_length=120)
    cat: str = Field(max_length=30)
    city: str = Field(max_length=60)
    desc: str = Field(min_length=10, max_length=1000)
