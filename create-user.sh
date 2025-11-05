curl http://localhost:3000/products \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cocaina do Cariani",
    "price": 10.99,
    "description": "É creatina na verdade."
}'

- jwt
- documentation
- tests