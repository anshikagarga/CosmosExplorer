# COSMOS EXPLORER
## API Architecture and Integration Planning

**Project Name:** Cosmos Explorer  
**Document Type:** API Design  
**Phase:** 1.7 — System Architecture  
**Task:** 1.7.5  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the MVP API structure, request and response contracts, error behavior, authentication, validation, and external API integration.

An **API** is a defined contract through which the frontend communicates with the backend. A good API is:

- Predictable.
- Validated.
- Secure.
- Easy to test.
- Explicit about errors.
- Limited to approved capabilities.

## 2. API Conventions

| Convention | Decision |
|---|---|
| Base path | `/api/v1` |
| Format | JSON |
| Response envelope | Consistent `data` and `error` structure |
| Pagination | Cursor-based |
| Authentication | JWT access token |
| External APIs | Backend proxy only |
| Content scope | Approved Saturn facts and sources |
| Profile scope | Name, email, and preferences |

## 3. Response Envelope

### Success response

```json
{
  "data": {
    "id": "resource-id"
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

### Collection response

```json
{
  "data": [],
  "meta": {
    "requestId": "request-id",
    "nextCursor": "opaque-cursor",
    "hasMore": false
  }
}
```

### Error response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields are invalid.",
    "details": [
      {
        "field": "email",
        "message": "Enter a valid email address."
      }
    ]
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

The frontend should use `error.code` for handling and `error.message` for display.

## 4. HTTP Methods

| Method | Use |
|---|---|
| `GET` | Retrieve resources |
| `POST` | Create an account or session |
| `PATCH` | Update allowed profile fields |
| `DELETE` | End a session or deactivate a resource where approved |

The MVP does not use `PUT` because partial profile updates are sufficient.

## 5. Status Codes

| Status | Meaning |
|---|---|
| `200` | Request succeeded |
| `201` | Resource created |
| `204` | Request succeeded without a response body |
| `400` | Request is malformed |
| `401` | Authentication is missing or invalid |
| `403` | Authenticated user lacks permission |
| `404` | Resource was not found |
| `409` | Resource conflicts with existing data |
| `429` | Rate limit exceeded |
| `500` | Unexpected server failure |
| `502` | External provider failed |
| `503` | Service temporarily unavailable |

## 6. Endpoint Summary

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/v1/saturn/facts` | No | Retrieve approved guided facts |
| `GET` | `/api/v1/saturn/facts/:slug` | No | Retrieve one approved fact |
| `GET` | `/api/v1/sources` | No | Retrieve approved source list |
| `GET` | `/api/v1/sources/:slug` | No | Retrieve source detail |
| `POST` | `/api/v1/auth/register` | No | Create an account |
| `POST` | `/api/v1/auth/login` | No | Authenticate and return a JWT |
| `POST` | `/api/v1/auth/logout` | Yes | End the current session |
| `GET` | `/api/v1/auth/me` | Yes | Retrieve authenticated account identity |
| `GET` | `/api/v1/profile` | Yes | Retrieve basic profile |
| `PATCH` | `/api/v1/profile` | Yes | Update allowed profile fields |
| `GET` | `/api/v1/health` | No | Report service health |

No endpoints are defined for:

- Saved discoveries.
- Learning progress.
- AI assistant.
- ML models.
- Robotics.
- Missions.
- Admin content management.

## 7. Saturn Content Endpoints

### GET `/api/v1/saturn/facts`

**Purpose:** Return the approved Saturn guided sequence.

**Query parameters**

| Parameter | Type | Required | Rules |
|---|---|---:|---|
| `cursor` | String | No | Opaque cursor |
| `limit` | Integer | No | 1-6 for the MVP |

**Success response**

```json
{
  "data": [
    {
      "id": "fact-id",
      "slug": "saturn-rings",
      "order": 1,
      "title": "Saturn's rings",
      "explanation": "Beginner-friendly explanation",
      "limitation": "The visualization simplifies scale and appearance.",
      "source": {
        "organization": "NASA",
        "title": "Saturn",
        "publishedAt": "2026-01-01",
        "url": "https://example.org/source",
        "relevance": "Supports this fact."
      },
      "reviewStatus": "approved"
    }
  ],
  "meta": {
    "requestId": "request-id",
    "nextCursor": null,
    "hasMore": false
  }
}
```

**Errors**

- `400 INVALID_CURSOR`
- `503 CONTENT_UNAVAILABLE`

### GET `/api/v1/saturn/facts/:slug`

**Purpose:** Return one approved fact.

**Errors**

- `400 INVALID_SLUG`
- `404 FACT_NOT_FOUND`
- `503 CONTENT_UNAVAILABLE`

## 8. Source Endpoints

### GET `/api/v1/sources`

**Purpose:** Return approved source records used by the Saturn journey.

**Query parameters**

| Parameter | Type | Required | Rules |
|---|---|---:|---|
| `cursor` | String | No | Opaque cursor |
| `limit` | Integer | No | 1-20 |

**Success response**

```json
{
  "data": [
    {
      "id": "source-id",
      "slug": "nasa-saturn",
      "organization": "NASA",
      "title": "Saturn",
      "publishedAt": "2026-01-01",
      "relevance": "Supports the Saturn overview.",
      "limitation": "The page contains broader context.",
      "reviewStatus": "approved"
    }
  ],
  "meta": {
    "requestId": "request-id",
    "nextCursor": null,
    "hasMore": false
  }
}
```

**Errors**

- `400 INVALID_CURSOR`
- `503 SOURCES_UNAVAILABLE`

### GET `/api/v1/sources/:slug`

**Purpose:** Return source detail for one approved source.

**Success response**

```json
{
  "data": {
    "id": "source-id",
    "slug": "nasa-saturn",
    "organization": "NASA",
    "title": "Saturn",
    "publishedAt": "2026-01-01",
    "url": "https://example.org/source",
    "relevance": "Supports the Saturn overview.",
    "limitation": "The page contains broader context.",
    "reviewStatus": "approved"
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

**Errors**

- `400 INVALID_SLUG`
- `404 SOURCE_NOT_FOUND`
- `502 EXTERNAL_SOURCE_UNAVAILABLE`
- `503 SOURCES_UNAVAILABLE`

## 9. Authentication Endpoints

### POST `/api/v1/auth/register`

**Request**

```json
{
  "email": "user@example.com",
  "password": "minimum-length-password",
  "name": "User Name"
}
```

**Rules**

- Email is normalized and unique.
- Password is validated using a documented policy.
- Name is optional or required according to the final UX decision.
- Password is never stored as plain text.

**Success**

- `201 CREATED`
- Returns a JWT access token and safe account identity.

**Errors**

- `400 VALIDATION_ERROR`
- `409 EMAIL_ALREADY_EXISTS`
- `429 RATE_LIMITED`

### POST `/api/v1/auth/login`

**Request**

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Success**

- `200 OK`
- Returns a JWT access token and safe account identity.

**Errors**

- `400 VALIDATION_ERROR`
- `401 INVALID_CREDENTIALS`
- `429 RATE_LIMITED`

### POST `/api/v1/auth/logout`

**Authentication:** Required.

**Success**

- `204 NO_CONTENT`

**Errors**

- `401 UNAUTHORIZED`

### GET `/api/v1/auth/me`

**Authentication:** Required.

**Success**

- Returns safe account identity and profile summary.

**Errors**

- `401 UNAUTHORIZED`
- `404 USER_NOT_FOUND`

## 10. Profile Endpoints

### GET `/api/v1/profile`

**Authentication:** Required.

**Success**

```json
{
  "data": {
    "name": "User Name",
    "email": "user@example.com",
    "preferences": {
      "reducedMotion": false,
      "contentDetail": "beginner"
    }
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

**Errors**

- `401 UNAUTHORIZED`
- `404 PROFILE_NOT_FOUND`

### PATCH `/api/v1/profile`

**Authentication:** Required.

**Request**

```json
{
  "name": "Updated Name",
  "preferences": {
    "reducedMotion": true,
    "contentDetail": "detailed"
  }
}
```

**Rules**

- Email changes require a separate verified flow and are not included in the initial patch.
- Unknown fields are rejected.
- Preferences are validated against approved enum values.

**Errors**

- `400 VALIDATION_ERROR`
- `401 UNAUTHORIZED`
- `403 PROFILE_UPDATE_NOT_ALLOWED`
- `404 PROFILE_NOT_FOUND`

## 11. Validation Rules

The API must validate:

- Required fields.
- Field types.
- String length.
- Email format.
- Slug format.
- Cursor format.
- Pagination limits.
- Profile enum values.
- JWT structure and expiry.
- Allowed update fields.

Validation must occur on the server even when the frontend validates first.

## 12. Authentication Header

Protected endpoints use:

```text
Authorization: Bearer <jwt-access-token>
```

The backend must:

- Verify signature.
- Verify expiry.
- Verify expected issuer and audience.
- Reject malformed tokens.
- Return `401 UNAUTHORIZED` without exposing internal details.

## 13. Rate Limits

| Endpoint group | Initial limit |
|---|---|
| Auth register | 5 requests per 10 minutes per IP |
| Auth login | 10 requests per 10 minutes per IP |
| Protected profile | 60 requests per minute per user |
| Public content | 120 requests per minute per IP |
| Source detail | 60 requests per minute per IP |

Rate limits are initial safeguards and must be monitored before changing.

## 14. External API Integration

The external astronomy API is:

- Called only by the backend.
- Proxied through the source service.
- Protected by provider credentials stored in environment variables.
- Limited to read-only metadata.
- Cached only for source metadata.
- Normalized before returning to the frontend.

### Adapter behavior

1. Receive an approved source request.
2. Check source metadata cache.
3. On a cache miss, call the provider.
4. Validate and normalize the response.
5. Store approved metadata in cache.
6. Return a stable API response.

### Provider failure behavior

- Return `502 EXTERNAL_SOURCE_UNAVAILABLE` if no approved fallback exists.
- Use reviewed fallback metadata only when explicitly approved.
- Log provider status without exposing credentials.
- Never fabricate source data.

## 15. Caching

Cache scope:

- Source metadata.
- Provider response metadata.
- Approved source detail.

Do not cache:

- JWTs.
- Passwords.
- Profile data.
- Authentication responses.
- User-specific content.

Initial cache policy:

- Short-lived source metadata TTL.
- Explicit invalidation when source content is reviewed or updated.
- Clear cache keys by source identifier.

## 16. Error Handling

The backend should:

- Use stable error codes.
- Return safe messages.
- Include field-level details only for validation errors.
- Include a request ID.
- Log operational details server-side.
- Avoid exposing database or provider internals.

The frontend should:

- Map known error codes.
- Show clear user messages.
- Preserve journey state.
- Offer retry or return actions.

## 17. API Security Principles

- Validate every input.
- Use HTTPS.
- Keep provider keys on the server.
- Use JWT expiry and signature verification.
- Apply rate limits.
- Restrict CORS to approved origins.
- Avoid verbose errors.
- Use least-privilege database credentials.
- Log without sensitive values.

Detailed security planning belongs to Task 1.7.6.

## 18. API Testing Requirements

Each endpoint requires:

- Success-case tests.
- Validation tests.
- Authentication tests.
- Authorization tests.
- Not-found tests.
- Rate-limit tests.
- Error-envelope tests.
- External provider failure tests.
- Cache behavior tests for source metadata.

---

## Review Checklist

- [x] API routes are limited to approved MVP functionality.
- [x] `/api/v1` and consistent response envelopes are used.
- [x] Cursor pagination is defined.
- [x] Authentication and profile endpoints are included.
- [x] Request validation and status codes are clear.
- [x] External APIs are proxied through the backend.
- [x] Source metadata caching is limited and explicit.
- [x] Error handling and rate limits are defined.
- [x] No unapproved feature endpoint is added.

**Status:** Approved.
