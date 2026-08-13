# Mock API Contract

All endpoints are simulated locally using JSON data in `/src/data/`
and handlers in `/src/app/api/`.

Real HTTP behavior is simulated:

- Network latency (50-300ms random delay)
- Error status codes (404, 400, 500)
- Pagination
- Filtering and sorting

## Base Response Format

All endpoints return:

{
"success": true,
"data": {},
"timestamp": "2026-07-24T12:00:00.000Z"
}

On error:

{
"success": false,
"error": "Error message here",
"code": "ERROR_CODE",
"timestamp": "2026-07-24T12:00:00.000Z"
}

## Endpoints

### Feed Items

#### GET /api/feed

Returns a paginated list of feed items.

Query parameters:

| Parameter | Type   | Default   | Example         |
| --------- | ------ | --------- | --------------- |
| page      | number | 1         | ?page=2         |
| pageSize  | number | 10        | ?pageSize=20    |
| category  | string | none      | ?category=React |
| tag       | string | none      | ?tag=Advanced   |
| search    | string | none      | ?search=Server  |
| sort      | string | createdAt | ?sort=views     |

Example:

GET /api/feed?category=React&sort=likes&page=1&pageSize=10

#### GET /api/feed/:id

Returns one feed item.

Example:

GET /api/feed/item-1

404 example:

{
"success": false,
"error": "Item with id \"item-999\" not found",
"code": "ITEM_NOT_FOUND"
}

### Items

#### POST /api/items

Creates a new feed item.

Request:

{
"title": "My Article Title",
"description": "Article description...",
"category": "React",
"tags": ["React 19", "Advanced"],
"image": "https://example.com/image.jpg",
"imageAlt": "Description for accessibility"
}

Returns:

201 Created

#### PATCH /api/items/:id

Updates an existing feed item.

All fields are optional.

Example:

{
"title": "Updated Title",
"description": "Updated description",
"category": "State Management",
"tags": ["Redux", "Advanced"]
}

### Users

#### GET /api/users/:id

Returns a single user profile.

### Comments

#### GET /api/comments

Query parameters:

| Parameter | Required | Example        |
| --------- | -------- | -------------- |
| itemId    | YES      | ?itemId=item-1 |
| sort      | NO       | ?sort=popular  |

### Metrics

#### GET /api/metrics

Returns aggregated dashboard metrics.
