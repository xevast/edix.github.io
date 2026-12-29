# Database schema

The current static website has no database and does not create user accounts or store documents. PDF preview uses a temporary browser Blob URL and is released when the user closes the preview or leaves the page. The only persisted preference is the theme name in `localStorage`.

The supplied feature list includes database and backend requirements (sections 35–36). Those remain unimplemented; define and validate the schema, relationships, indexes, migrations, retention, and backup plan as part of a separately scoped backend milestone.
