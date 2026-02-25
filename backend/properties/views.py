from django.http import JsonResponse
from properties.services import fetch_property_data

def property_view(request):
    address = request.GET.get('address')

    if not address:
        return JsonResponse({"error": "Address is required"}, status=400)

    data = fetch_property_data(address)
    
    if "error" in data:
        return JsonResponse(data, status=500)
        
    return JsonResponse(data)

# Create your views here.
