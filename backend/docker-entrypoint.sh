#!/bin/sh

# Run migrations
npx prisma migrate deploy

# Seed the database (optional, check if you want this every time)
# npx prisma db seed

# Start the application
npm start
