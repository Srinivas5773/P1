.PHONY: install build start test docker-build docker-run

install:
	npm install

build:
	npm run build

start:
	npm start

test:
	npm test

docker-build:
	docker build -t vasustores-ecommerce .

docker-run:
	docker run -p 8000:8000 vasustores-ecommerce
