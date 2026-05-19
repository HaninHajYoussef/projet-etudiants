# Projet Etudiants — Toutes les Parties

## Structure

```
projet-etudiants/
├── api-spring-boot/     ← Partie 1,2,3,4
├── grading-service/     ← Partie 3,4
├── eureka-server/       ← Partie 3,4
├── api-gateway/         ← Partie 3,4
├── frontend/            ← Partie 3,4 (Next.js)
├── auth-service/        ← Partie 4 (Node.js JWT)
├── mobile-app/          ← Flutter
├── k8s/                 ← Kubernetes
├── .github/             ← CI/CD GitHub Actions
└── docker-compose.yml
```

## Branches Git

| Branche | Partie |
|---------|--------|
| main | Partie 1 — API basique |
| version-2 | Partie 2 — Redis + Swagger |
| version-3 | Partie 3 — Microservices |
| version-4 | Partie 4 — Tests + Auth JWT |

## Lancement

```bash
docker compose up --build
```

## URLs

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Frontend Next.js |
| http://localhost:8080/api/etudiants | Etudiants via Gateway |
| http://localhost:8080/api/notes | Notes via Gateway |
| http://localhost:8761 | Eureka Dashboard |
| http://localhost:3001/auth/login | Auth JWT |
| http://localhost:8081/swagger-ui.html | Swagger etudiants |
| http://localhost:8082/swagger-ui.html | Swagger notes |

## Tests

```bash
cd api-spring-boot && mvn verify
```

## Mobile Flutter

```bash
cd mobile-app && flutter pub get && flutter run
```
