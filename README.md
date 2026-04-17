# FullStackApp

# Comando para criar um container
docker compose up -d db

# Comando para entrar no container postgres
docker exec -it db psql -U postgres

# Comando para criar e iniciar os containers definidos no compose
docker compose up -d goapp

# Listas todos os containers 
docker ps -a