-- CHALLENGE 1: Test cases for the update_customer_company function
-- This file contains comprehensive test cases for all scenarios

-- Setup: Ensure we have test data
-- (This should be run after sample-data.sql)

-- Test 1: Valid update scenario
-- Expected: Success response with updated company
SELECT 'Test 1: Valid update' as test_name;
SELECT update_customer_company('Updated Company Name', '550e8400-e29b-41d4-a716-446655440001') as result;

-- Test 2: Invalid customer ID (non-existent UUID)
-- Expected: Error response "Customer not found"
SELECT 'Test 2: Invalid customer ID' as test_name;
SELECT update_customer_company('Some Company', '550e8400-e29b-41d4-a716-446655440999') as result;

-- Test 3: Empty company name
-- Expected: Error response "Company name is required"
SELECT 'Test 3: Empty company name' as test_name;
SELECT update_customer_company('', '550e8400-e29b-41d4-a716-446655440001') as result;

-- Test 4: NULL company name
-- Expected: Error response "Company name is required"
SELECT 'Test 4: NULL company name' as test_name;
SELECT update_customer_company(NULL, '550e8400-e29b-41d4-a716-446655440001') as result;

-- Test 5: NULL customer ID
-- Expected: Error response "Customer ID is required"
SELECT 'Test 5: NULL customer ID' as test_name;
SELECT update_customer_company('Some Company', NULL) as result;

-- Test 6: Company name with only whitespace
-- Expected: Error response "Company name is required"
SELECT 'Test 6: Whitespace-only company name' as test_name;
SELECT update_customer_company('   ', '550e8400-e29b-41d4-a716-446655440001') as result;

-- Test 7: Update to same company name
-- Expected: Success response with updated: false
SELECT 'Test 7: Same company name (no change)' as test_name;
SELECT update_customer_company('Updated Company Name', '550e8400-e29b-41d4-a716-446655440001') as result;

-- Test 8: Valid update for different customer
-- Expected: Success response with updated company
SELECT 'Test 8: Valid update for second customer' as test_name;
SELECT update_customer_company('New Tech Solutions', '550e8400-e29b-41d4-a716-446655440002') as result;

-- Test 9: Very long company name (edge case)
-- Expected: Success response (assuming VARCHAR(255) limit is handled by database)
SELECT 'Test 9: Very long company name' as test_name;
SELECT update_customer_company(
    'This is a very long company name that might test the limits of our VARCHAR field and see how it handles extremely long input values that could potentially cause issues with database storage or display in the user interface',
    '550e8400-e29b-41d4-a716-446655440003'
) as result;

-- Test 10: Company name with special characters
-- Expected: Success response
SELECT 'Test 10: Company name with special characters' as test_name;
SELECT update_customer_company('Company & Associates, LLC (Est. 2023)', '550e8400-e29b-41d4-a716-446655440001') as result;

-- Verification queries to check the results
SELECT 'Verification: Check updated customers' as verification;
SELECT id, name, company, updated_at FROM customers ORDER BY updated_at DESC;

SELECT 'Verification: Check audit logs' as verification;
SELECT customer_id, field_name, old_value, new_value, updated_at 
FROM customer_audit_logs 
ORDER BY updated_at DESC;
