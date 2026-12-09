"""Shared pagination classes for consistent list responses."""

from rest_framework.exceptions import ValidationError
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class StandardResultsPagination(PageNumberPagination):
    """Paginate list endpoints with a consistent envelope and metadata."""

    page_size = 20
    page_size_query_param = "page_size"
    max_page_size = 100

    def get_page_size(self, request):
        if self.page_size_query_param:
            raw_value = request.query_params.get(self.page_size_query_param)
            if raw_value is not None and raw_value != "":
                try:
                    parsed = int(raw_value)
                except (TypeError, ValueError) as exc:
                    raise ValidationError(
                        {self.page_size_query_param: ["Must be a positive integer."]}
                    ) from exc
                if parsed < 1 or parsed > self.max_page_size:
                    raise ValidationError(
                        {
                            self.page_size_query_param: [
                                f"Must be between 1 and {self.max_page_size}."
                            ]
                        }
                    )
                return parsed
        return self.page_size

    def get_paginated_response(self, data):
        next_page = self.page.next_page_number() if self.page.has_next() else None
        previous_page = (
            self.page.previous_page_number() if self.page.has_previous() else None
        )
        return Response(
            {
                "success": True,
                "data": data,
                "meta": {
                    "pagination": {
                        "count": self.page.paginator.count,
                        "page": self.page.number,
                        "page_size": self.get_page_size(self.request),
                        "total_pages": self.page.paginator.num_pages,
                        "next": next_page,
                        "previous": previous_page,
                    }
                },
            }
        )
