# Data Model: Contacts Management

## Entity: Contact

| Field        | Type     | Required | Description                                 |
|--------------|----------|----------|---------------------------------------------|
| id           | string   | Yes      | Unique identifier                           |
| firstName    | string   | Yes      | BSD staff first name                        |
| lastName     | string   | Yes      | BSD staff last name                         |
| email        | string   | Yes      | BSD staff email address                     |
| mobilePhone  | string   | No       | BSD staff mobile phone                      |
| title        | string   | No       | BSD staff title/role                        |
| comments     | string   | No       | Additional notes/comments                    |

## Relationships
- Contacts are referenced by appointments (via `contactId`).
- Deletion of contacts referenced by appointments is prevented or requires reassignment.

## Validation Rules
- `firstName`, `lastName`, and `email` are required.
- `email` must be a valid email format.
- `mobilePhone` should be a valid phone format if provided.
- No duplicate contacts (same name and email).
