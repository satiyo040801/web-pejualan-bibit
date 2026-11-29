# Production Dockerfile for Laravel Backend
FROM php:8.4-fpm-alpine

# Set working directory
WORKDIR /var/www/backend

# Install system dependencies
RUN apk add --no-cache \
    nginx \
    supervisor \
    curl \
    git \
    bash \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    libzip-dev \
    icu-dev \
    oniguruma-dev \
    mysql-client

# Configure and install PHP extensions
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
        pdo_mysql \
        mbstring \
        exif \
        pcntl \
        bcmath \
        gd \
        zip \
        opcache \
        intl

# Install Composer from official image
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Copy composer definition files first for optimal layer caching
COPY composer.json composer.lock ./

# Install Composer dependencies (production only, no dev, without running scripts yet)
RUN composer install --no-dev --no-interaction --no-scripts --no-autoloader --prefer-dist --ignore-platform-req=php+

# Copy full application code
COPY . .

# Generate optimized Composer classmap
RUN composer dump-autoload --optimize --no-dev --classmap-authoritative

# Copy custom PHP configuration
COPY php.ini /usr/local/etc/php/conf.d/custom-production.ini

# Copy Nginx configuration (Alpine uses /etc/nginx/http.d/)
RUN mkdir -p /etc/nginx/http.d
COPY nginx.conf /etc/nginx/http.d/default.conf

# Copy Supervisord configuration
COPY supervisord.conf /etc/supervisord.conf

# Copy and set up entrypoint script
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
    && chmod +x /usr/local/bin/docker-entrypoint.sh

# Set ownership and permissions for Laravel writable directories
RUN chown -R www-data:www-data /var/www/backend/storage /var/www/backend/bootstrap/cache \
    && chmod -R 775 /var/www/backend/storage /var/www/backend/bootstrap/cache

# Expose backend port
EXPOSE 8000

# Set entrypoint and default command
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
