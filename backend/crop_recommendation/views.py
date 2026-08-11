from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .ml_model import recommend_crop
import json

@csrf_exempt
def crop_prediction(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)

            N = float(data["N"])
            P = float(data["P"])
            K = float(data["K"])
            temperature = float(data["temperature"])
            humidity = float(data["humidity"])
            ph = float(data["ph"])
            rainfall = float(data["rainfall"])

            crop = recommend_crop(
                N, P, K,
                temperature,
                humidity,
                ph,
                rainfall
            )

            return JsonResponse({
                "success": True,
                "recommended_crop": crop
            })

        except Exception as e:
            return JsonResponse({
                "success": False,
                "error": str(e)
            }, status=400)

    return JsonResponse({
        "success": False,
        "error": "Only POST requests are allowed"
    }, status=405)