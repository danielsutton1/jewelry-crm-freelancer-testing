# Challenge 5 Solution Explanation

## Your Solution

_Please explain your approach to solving this challenge_

Added null/undefined checks at every level, handled empty arrays, and prevented division by zero.

## Data Transformation Strategy

_How did you handle undefined data scenarios?_

Check if orders is null/undefined/not array → return zero values. Check each order and items array before processing.

## Error Handling Implementation

_How did you implement proper error handling?_

- Early returns for invalid input (undefined, null, not array)
- Graceful degradation - skip invalid items instead of crashing
- Division by zero protection

## Data Validation Approach

_How did you add data validation?_

Validate at multiple levels:

- Top level: `!orders || !Array.isArray(orders) || orders.length === 0`
- Order level: `!order || !order.items`
- Item level: `typeof item.price !== "number"`

## TypeScript Implementation

_How did you implement proper TypeScript types?_

Updated parameter types to accept `Order[] | undefined | null` and added proper return types. Used type casting for statusCounts.

## Testing Strategy

_How did you test your solution?_

Created 8 tests:

1. Valid data
2. Empty array
3. Undefined
4. Null
5. Missing items
6. Multiple orders
7. Order statistics
8. Undefined statistics

## Time Taken

_How long did this challenge take you to complete?_

Approximately 40 minutes.

## Questions or Clarifications

_Any questions about the requirements or suggestions for improvement?_
