#!/bin/sh

echo "Running database migrations..."
npx medusa db:migrate || echo "Migrations skipped (already applied or non-critical error)"

echo "Starting Medusa server..."
exec npx medusa start
