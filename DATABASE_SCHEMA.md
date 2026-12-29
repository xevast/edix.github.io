# Database schema

The initial Prisma schema lives at `prisma/schema.prisma`; PostgreSQL connection configuration is in `prisma.config.ts`. A client helper is available in `src/lib/db.ts`. No database migration has been generated or applied yet.

## Initial entities

| Domain | Models |
| --- | --- |
| Identity | `User`, `Session`, `UserPreference`, `ApiKey` |
| Documents | `Document`, `DocumentVersion`, `Folder`, `Project`, `Tag`, `DocumentTag` |
| Processing | `ProcessingJob` |
| Access and collaboration | `Share`, `Permission`, `Annotation`, `Comment`, `Signature`, `Notification` |
| Billing and accountability | `Subscription`, `AuditLog` |

Foreign keys, uniqueness constraints, and query indexes are declared in the Prisma schema. Role, document, job, subscription, and share-access states use enums.

## Data handling constraints

- `storageKey` is an opaque private-storage identifier, never a public URL.
- Session and API-key material is represented by hashes only.
- Audit metadata and annotation/comment payloads require validated, size-bounded input at the API boundary.
- `BigInt` file sizes must be serialized safely in JSON endpoints.
- Add and review a migration with a live local PostgreSQL instance before depending on schema behavior; do not use `db push` against production.
- Retention, backups, encryption, and account deletion workflows remain to be designed and tested.
