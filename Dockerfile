FROM python:3.12-slim

ENV PYTHONIOENCODING=utf-8 \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    FOCUSPET_DB=/app/data/focuspet.sqlite3

WORKDIR /app
COPY server.py user_store.py feedback_hub.py ./
COPY public ./public

RUN mkdir -p /app/data
VOLUME ["/app/data"]
EXPOSE 8765

CMD ["sh", "-c", "exec python server.py --host 0.0.0.0 --port \"${PORT:-8765}\" --no-browser"]
