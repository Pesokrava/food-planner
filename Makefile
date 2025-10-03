.PHONY: run-dev stop-dev purge-db

run-dev:
	@echo "Starting PostgreSQL database..."
	docker compose up -d db

	@echo "Starting FastAPI backend..."
	cd backend && source .venv/bin/activate && export DATABASE_URL="postgresql://user:password@localhost:5432/foodplanner_db" && uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
	@echo "FastAPI backend started in background (PID $$!)"

	@echo "Starting React frontend..."
	cd frontend && npm run dev &
	@echo "React frontend started in background (PID $$!)"

	@echo "Development environment started. Access frontend at http://localhost:5173 and backend at http://localhost:8000"

purge-db:
	@echo "WARNING: This will permanently delete all data in the PostgreSQL database volume!"
	@read -p "Are you sure you want to proceed? (y/N) " confirm && [[ $$confirm == [yY] || $$confirm == [yY][eE][sS] ]] || exit 1
	docker volume rm food-planner_pg_data
	@echo "PostgreSQL database volume removed."

stop-dev:
	@echo "Stopping PostgreSQL database..."
	docker compose down db

	@echo "Stopping FastAPI backend..."
	pkill -f "uvicorn main:app"

	@echo "Stopping React frontend..."
	pkill -f "npm run dev"

	@echo "Development environment stopped."