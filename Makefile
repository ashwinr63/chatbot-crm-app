.PHONY: help build up down logs clean restart dev prod

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build all containers
	docker-compose build

up: ## Start all services
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## Show logs for all services
	docker-compose logs -f

logs-backend: ## Show backend logs
	docker-compose logs -f backend

logs-frontend: ## Show frontend logs
	docker-compose logs -f frontend

restart: ## Restart all services
	docker-compose restart

clean: ## Clean up containers and volumes
	docker-compose down -v --remove-orphans
	docker system prune -f

dev: ## Start development environment
	docker-compose -f docker-compose.yml up --build

prod: ## Start production environment
	docker-compose -f docker-compose.prod.yml up -d

shell-backend: ## Access backend container shell
	docker-compose exec backend /bin/bash

shell-frontend: ## Access frontend container shell
	docker-compose exec frontend /bin/sh

health: ## Check health of all services
	docker-compose ps
	@echo "Backend health:"
	@curl -s http://localhost:8000/health | jq . || echo "Backend not responding"
	@echo "Frontend health:"
	@curl -s http://localhost:3000/ | head -n 1 || echo "Frontend not responding"
