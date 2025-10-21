-- CHALLENGE 1: Test cases for the update_customer_company function
-- This file should contain your test cases

-- TODO: Create test cases here
-- You should test:
-- 1. Valid update scenario
-- 2. Invalid customer ID
-- 3. Empty company name
-- 4. NULL company name
-- 5. Edge cases


-- SOLUTION:
-- First, ensure sample data is loaded
-- Assuming we have these sample customer IDs from sample-data.sql:
-- '550e8400-e29b-41d4-a716-446655440001' - John Doe
-- '550e8400-e29b-41d4-a716-446655440002' - Jane Smith
-- '550e8400-e29b-41d4-a716-446655440003' - Bob Johnson

-- ============================================
-- TEST 1: Valid update scenario
-- Expected: success = true, company updated
-- ============================================
SELECT 'Test 1: Valid update' AS test_name;
SELECT update_customer_company('New Tech Solutions Inc', '550e8400-e29b-41d4-a716-446655440001');
-- Verify the update
SELECT id, name, company FROM customers WHERE id = '550e8400-e29b-41d4-a716-446655440001';

-- ============================================
-- TEST 2: Invalid customer ID (non-existent UUID)
-- Expected: success = false, error = "Customer not found"
-- ============================================
SELECT 'Test 2: Invalid customer ID' AS test_name;
SELECT update_customer_company('Some Company', '00000000-0000-0000-0000-000000000000');

-- ============================================
-- TEST 3: Empty company name (blank string)
-- Expected: success = false, error = "Company name is required"
-- ============================================
SELECT 'Test 3: Empty company name' AS test_name;
SELECT update_customer_company('', '550e8400-e29b-41d4-a716-446655440002');

-- ============================================
-- TEST 4: NULL company name
-- Expected: success = false, error = "Company name is required"
-- ============================================
SELECT 'Test 4: NULL company name' AS test_name;
SELECT update_customer_company(NULL, '550e8400-e29b-41d4-a716-446655440002');

-- ============================================
-- TEST 5: Whitespace-only company name
-- Expected: success = false, error = "Company name is required"
-- ============================================
SELECT 'Test 5: Whitespace-only company name' AS test_name;
SELECT update_customer_company('   ', '550e8400-e29b-41d4-a716-446655440002');

-- ============================================
-- TEST 6: Valid update with special characters
-- Expected: success = true, special chars preserved
-- ============================================
SELECT 'Test 6: Special characters in company name' AS test_name;
SELECT update_customer_company('O''Brien & Associates, LLC.', '550e8400-e29b-41d4-a716-446655440003');
SELECT id, name, company FROM customers WHERE id = '550e8400-e29b-41d4-a716-446655440003';

-- ============================================
-- TEST 7: Verify audit logs were created
-- Expected: Audit entries exist for successful updates
-- ============================================
SELECT 'Test 7: Audit logs verification' AS test_name;
SELECT 
    customer_id,
    action,
    old_value,
    new_value,
    changed_by,
    created_at
FROM customer_audit_logs
ORDER BY created_at DESC
LIMIT 5;
