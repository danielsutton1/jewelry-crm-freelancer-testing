# Challenge 3 Solution Explanation

## Your Solution

_Please explain your approach to solving this challenge_

Fixed undefined data handling using nullish coalescing operator (`??`), added error handling with proper logging, and validated input parameters.

## Data Handling Strategy

_How did you handle undefined data scenarios?_

Used `data ?? []` for array methods and `data ?? null` for single item methods. This ensures never returning undefined.

## Error Handling Implementation

_How did you implement proper error handling?_

- Check for `error` after Supabase query
- Throw descriptive errors for database failures
- Handle "not found" case separately (PGRST116 code)

## TypeScript Implementation

_How did you implement proper TypeScript types?_

Created `Order` interface with proper types including union type for status field.

## Data Validation Approach

_How did you add data validation?_

Validate `id` parameter is not empty before querying. Throw error if invalid.

## Testing Strategy

_How did you test your solution?_

Created 6 tests:

1. Returns array
2. Never returns undefined
3. Handles empty results
4. Returns null for non-existent ID
5. Throws error for empty ID
6. Returns order for valid ID

## Time Taken

_How long did this challenge take you to complete?_

Approximately 20 minutes. But I spent 10 minutes writing the documentation.

## Questions or Clarifications

_Any questions about the requirements or suggestions for improvement?_
