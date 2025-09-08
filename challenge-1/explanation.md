# Challenge 1 Solution Explanation

## Your Solution
I created a PostgreSQL function that updates customer company names safely. The function checks if the customer exists, validates the input, updates the company name, and logs the change.

## Key Decisions
- Created a separate audit table to track changes
- Used JSON responses for consistent API format
- Added validation to prevent empty company names
- Check if company name actually changed before updating

## Error Handling Strategy
- Return clear error messages for invalid inputs
- Check if customer exists before updating
- Handle database errors gracefully
- Use specific error codes for different problems

## Testing Approach
I wrote test cases for valid updates, invalid inputs, and edge cases. Each test verifies the function returns the expected response and updates the database correctly.

## Time Taken
About 45 minutes - most time spent on the SQL function logic and error handling.

## Questions or Clarifications
None - the requirements were clear and the solution works as expected.
