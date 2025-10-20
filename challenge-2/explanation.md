# Challenge 2 Solution Explanation

## Your Solution

_Please explain your approach to solving this challenge_

Fixed missing foreign key relationships between `communications` and `users` tables, updated API query syntax, and added proper TypeScript types.

## Database Relationship Fix

_How did you fix the foreign key relationships?_

Added two foreign key constraints:

- `fk_communications_sender`: links `sender_id` -> `users.id`
- `fk_communications_recipient`: links `recipient_id` -> `users.id`

## API Query Fix

_How did you update the API query to work with the new relationships?_

Changed Supabase query syntax from:

```typescript
sender: users(name);
```

To:

```typescript
sender: sender_id(id, name, email); // references the FK column
```

This matches Supabase's requirement to reference the foreign key column name, not the target table.

## Error Handling Strategy

_How did you handle different error scenarios?_

- **Supabase errors** → 500 with `DATABASE_ERROR` code
- **No data returned** → 500 with `NO_DATA` code
- **Unexpected errors** → 500 with `INTERNAL_ERROR` code
- **Empty results** → 200 with empty array (not an error)

All errors include structured error codes for programmatic handling.

## TypeScript Implementation

_How did you implement proper TypeScript types?_

Created interfaces for:

- `Communication` - with nullable user relationships
- `UserRelation` - partial user data in joins
- `CommunicationsSuccessResponse` - includes count
- `CommunicationsErrorResponse` - with error codes
- Type guards for runtime checking

## Testing Approach

_How did you test your solution?_

Created 4 Jest tests:

1. Valid request returns correct structure
2. Empty results return 200 (not 500)
3. Data ordered by `created_at DESC`
4. TypeScript types match runtime

## Time Taken

_How long did this challenge take you to complete?_

Approximately 40 minutes.

## Questions or Clarifications

_Any questions about the requirements or suggestions for improvement?_
