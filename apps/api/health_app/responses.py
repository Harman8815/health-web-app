"""Standardized REST API response builders."""

from typing import Any

from rest_framework import status
from rest_framework.response import Response


def success_response(
    data: Any = None,
    message: str | None = None,
    status_code: int = status.HTTP_200_OK,
    meta: dict[str, Any] | None = None,
) -> Response:
    """Return a consistent success response envelope."""
    payload: dict[str, Any] = {
        "success": True,
        "data": data,
    }
    if message is not None:
        payload["message"] = message
    if meta is not None:
        payload["meta"] = meta
    return Response(payload, status=status_code)


def error_response(
    code: str,
    message: str,
    status_code: int = status.HTTP_400_BAD_REQUEST,
    details: Any = None,
) -> Response:
    """Return a consistent error response envelope."""
    error_body: dict[str, Any] = {
        "code": code,
        "message": message,
    }
    if details is not None:
        error_body["details"] = details
    return Response({"success": False, "error": error_body}, status=status_code)
