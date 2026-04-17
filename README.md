# FullStackApp

# Criar um container
docker compose up -d db

# Entrar no container postgres
docker exec -it db psql -U postgres

# Criar e iniciar os containers definidos no compose
docker compose up -d goapp

# Listar todos os containers 
docker ps -a

# Criar o frontend usando Next.js, sem inicializar um repositório
npx create-next-app@latest --no-git

# Biblioteca para fazer requisições HTTP no frontend
npm install axios

# Iniciar um servidor de desenvolvimento local
npm run dev