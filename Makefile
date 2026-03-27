DOCKER_COMPOSE_DEV = docker-compose.dev.yml
DOCKER_COMPOSE_PROD = docker-compose.prod.yml

.PHONY: dev build-dev stop-dev prod stop-prod db-gen db-run db-revert logs clean help

build:
	NODE_ENV=development docker-compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development build

dev:
	NODE_ENV=development docker-compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development up

stop-dev:
	docker compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development down

install:
	NODE_ENV=development docker-compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development exec -it api bun install

logs:
	docker compose -f $(DOCKER_COMPOSE_DEV) logs -f api

prod:
	NODE_ENV=production docker compose -f $(DOCKER_COMPOSE_PROD) up -d --build

stop-prod:
	docker compose -f $(DOCKER_COMPOSE_PROD) down

db-gen:
	@read -p "Enter migration name: " name; \
	docker compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development exec api bun typeorm-ts-node-commonjs migration:generate src/migrations/$$name -d src/data-source.ts

db-run:
	docker compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development exec api bun typeorm-ts-node-commonjs migration:run -d src/data-source.ts

db-revert:
	docker compose -f $(DOCKER_COMPOSE_DEV) --env-file .env.development exec api bun typeorm-ts-node-commonjs migration:revert -d src/data-source.ts

clean:
	docker system prune -f

help:
	@echo "NestJS + Bun + Docker Admin System 常用命令:"
	@echo "  make dev         - 启动开发环境 (Docker Compose)"
	@echo "  make stop-dev    - 停止开发环境"
	@echo "  make db-gen      - 生成数据库迁移文件"
	@echo "  make db-run      - 执行数据库迁移"
	@echo "  make prod        - 启动生产环境"
	@echo "  make clean       - 清理 Docker 冗余数据"
