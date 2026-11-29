---
name: svc-orders
kind: service
owner: platform
summary: Order and cart API (carts, totals, confirm)
compose_service: svc-orders
port: 8080
depends_on: [postgres, svc-payments]
docs: [AGENTS.md, docs/api.md]
test: ./scripts/test.sh svc-orders
---
Owns carts and their totals; calls svc-payments to authorise. Public API: docs/api.md. Events: none in v1.
