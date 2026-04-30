pnpm dev:frontend
pnpm dev:backend

pnpm prisma generate
pnpm prisma migrate dev

docker build -t pasale-backend .
docker run -p 3000:3000 pasale-backend

EXPO_PUBLIC_API_URL=http://IP_DEL_BACKEND:3000
Importante que sea la IP y no localhost
