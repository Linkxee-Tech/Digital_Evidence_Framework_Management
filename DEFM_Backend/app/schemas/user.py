from pydantic import BaseModel, EmailStr
from typing import Optional

class UserSchema(BaseModel):
    id: Optional[int] = None
    username: str
    email: EmailStr
    is_active: Optional[bool] = True

    class Config:
        orm_mode = True  # allows conversion from SQLAlchemy models
