from abc import ABC, abstractmethod
from typing import Optional
from pydantic import BaseModel, Field, field_validator

class PropertySchema(BaseModel):
    normalized_address: Optional[str] = Field(None, serialization_alias="Normalized Address")
    square_footage: Optional[int] = Field(None, ge=0, serialization_alias="Square Footage")
    lot_size_acres: Optional[float] = Field(None, serialization_alias="Lot Size Acres")
    year_built: Optional[int] = Field(None, serialization_alias="Year Built")
    property_type: Optional[str] = Field(None, serialization_alias="Property Type")
    bedrooms: Optional[int] = Field(None, ge=0, serialization_alias="Bedrooms")
    bathrooms: Optional[int] = Field(None, ge=0, serialization_alias="Bathrooms")
    room_count: Optional[int] = Field(None, serialization_alias="Room Count")
    septic_system: Optional[bool] = Field(False, serialization_alias="Septic System")
    valuation: Optional[float] = Field(None, serialization_alias="Valuation")

    model_config = {
        "populate_by_name": True,
    }

    @field_validator("lot_size_acres")
    @classmethod
    def round_acres(cls, v):
        return round(v, 2) if v is not None else None

class PropertyAdapter(ABC):
    @abstractmethod
    def adapt(self, raw_data: dict) -> PropertySchema:
        pass

class Provider1Adapter(PropertyAdapter):
    def adapt(self, raw_data: dict) -> PropertySchema:
        data = raw_data.get("data", {})
        features = data.get("features", {})
        
        return PropertySchema(
            normalized_address=data.get("formattedAddress"),
            square_footage=data.get("squareFootage"),
            lot_size_acres=self._sqft_to_acres(data.get("lotSizeSqFt")),
            year_built=data.get("yearBuilt"),
            property_type=data.get("propertyType"),
            bedrooms=data.get("bedrooms"),
            bathrooms=data.get("bathrooms"),
            room_count=features.get("roomCount"),
            septic_system=features.get("septicSystem"),
            valuation=data.get("lastSalePrice"),
        )

    def _sqft_to_acres(self, sqft):
        return sqft / 43560 if sqft else None

class Provider2Adapter(PropertyAdapter):
    def adapt(self, raw_data: dict) -> PropertySchema:
        data = raw_data.get("data", {})
        
        return PropertySchema(
            normalized_address=data.get("NormalizedAddress"),
            square_footage=data.get("SquareFootage"),
            lot_size_acres=data.get("LotSizeAcres"),
            year_built=data.get("YearConstructed"),
            property_type=data.get("PropertyType"),
            bedrooms=data.get("Bedrooms"),
            bathrooms=data.get("Bathrooms"),
            room_count=data.get("RoomCount"),
            septic_system=data.get("SepticSystem"),
            valuation=data.get("SalePrice"),
        )
