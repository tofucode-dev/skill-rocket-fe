#!/bin/bash
echo -n "Building... "
yarn build
echo "Done"

echo "Launching..."
docker-compose -f docker-compose.yml up
