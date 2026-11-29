# svc-orders API
- `GET /health` → `{"status":"ok"}` (checks the database)
- `GET /carts/:id` → `{"id", "items": [{"sku","name","qty","price_cents"}], "total_cents"}`
- `POST /carts/:id/confirm` → asks svc-payments to authorise the total → `{"cart", "authorized", "reason"?}`
