#!/bin/sh
set -e

echo "==> Initializing Laravel Application Container..."

# Ensure storage and cache directories exist
mkdir -p /var/www/backend/storage/framework/cache/data \
         /var/www/backend/storage/framework/sessions \
         /var/www/backend/storage/framework/views \
         /var/www/backend/storage/app/public/products \
         /var/www/backend/storage/app/public/hero \
         /var/www/backend/storage/app/public/avatars \
         /var/www/backend/storage/app/public/proofs \
         /var/www/backend/storage/logs \
         /var/www/backend/bootstrap/cache

# Ensure proper permissions (777 on storage prevents volume permission collisions between root and www-data)
chown -R www-data:www-data /var/www/backend/storage /var/www/backend/bootstrap/cache
chmod -R 777 /var/www/backend/storage /var/www/backend/bootstrap/cache

# Ensure Nginx temp buffering directories are owned by www-data to allow file uploads
mkdir -p /var/lib/nginx/tmp/client_body \
         /var/lib/nginx/tmp/proxy \
         /var/lib/nginx/tmp/fastcgi \
         /var/log/nginx
chown -R www-data:www-data /var/lib/nginx /var/log/nginx
chmod -R 777 /var/lib/nginx

# Clean any broken storage directory or link, then recreate proper symlink
rm -rf /var/www/backend/public/storage
php artisan storage:link || true

# Generate application key if missing
if [ -z "$APP_KEY" ]; then
    if ! grep -q "APP_KEY=base64:" /var/www/backend/.env 2>/dev/null; then
        echo "==> Generating application key..."
        php artisan key:generate --force || true
    fi
fi

# In production mode, optimize Laravel caches for ultra-fast response times
if [ "$APP_ENV" = "production" ]; then
    echo "==> Production mode detected. Optimizing config, routes, and views..."
    php artisan config:cache || true
    php artisan route:cache || true
    php artisan view:cache || true
fi

echo "==> Starting web & php services via Supervisor..."
exec "$@"
