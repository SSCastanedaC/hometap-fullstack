# Add tenacity for retrying failed requests 
import tenacity
import requests
import logging
from django.conf import settings
from django.utils.module_loading import import_string
from pydantic import ValidationError


logger = logging.getLogger(__name__)

class PropertyProvider:
    def __init__(self, name, base_url, api_key, adapter=None):
        self.name = name
        self.base_url = base_url
        self.api_key = api_key
        self.adapter = adapter

    @tenacity.retry(
        stop=tenacity.stop_after_attempt(3),
        wait=tenacity.wait_exponential(multiplier=1, min=1, max=10)
    )
    def _fetch_data(self, address):
        if not self.api_key:
            raise ValueError(f"API key missing for {self.name}")
        
        params = {"address": address}
        headers = {"X-API-KEY": self.api_key}
        
        response = requests.get(self.base_url, params=params, headers=headers, timeout=10)
        response.raise_for_status()
        return response.json()  # Assuming JSON response

    def fetch_data(self, address):
        if not self.base_url:
            return {"error": f"Configuration for {self.name} is missing"}

        try:
            data = self._fetch_data(address)
            if self.adapter:
                schema_instance = self.adapter.adapt(data)
                return schema_instance.model_dump(by_alias=True)
            return data
        except ValidationError as e:
            logger.error(f"Validation error for {self.name}: {e}")
            return {"error": f"Invalid data format from {self.name}"}
        except tenacity.RetryError:
            logger.error(f"All retry attempts exhausted for {self.name}")
            return {"error": f"Failed to fetch data from {self.name} after retries"}
        except requests.exceptions.RequestException as e:
            logger.error(f"Error fetching from {self.name}: {e}")
            return {"error": f"Failed to fetch data: {str(e)}"}
        except ValueError as e:
            logger.error(f"Configuration error for {self.name}: {e}")
            return {"error": str(e)}

def fetch_property_data(address):
    results = {"providers": {}}
    
    provider_settings = getattr(settings, "PROPERTY_PROVIDERS", {})

    for name, config in provider_settings.items():
        adapter = None
        adapter_class_path = config.get("ADAPTER_CLASS")
        if adapter_class_path:
            try:
                adapter_class = import_string(adapter_class_path)
                adapter = adapter_class()
            except ImportError as e:
                logger.error(f"Could not import adapter {adapter_class_path}: {e}")

        provider = PropertyProvider(
            name=name,
            base_url=config.get("URL"),
            api_key=config.get("KEY"),
            adapter=adapter
        )
        data = provider.fetch_data(address)
        results["providers"][name] = data

    return results
