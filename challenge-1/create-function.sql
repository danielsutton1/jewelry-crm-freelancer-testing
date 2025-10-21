-- CHALLENGE 1: Create the missing update_customer_company function
-- This file should contain your SQL function definition

-- TODO: Create the update_customer_company function here
-- The function should:
-- 1. Accept company_name (VARCHAR) and customer_id (UUID) parameters
-- 2. Validate that the customer exists
-- 3. Validate that company_name is not empty or NULL
-- 4. Update the company field in the customers table
-- 5. Create an audit log entry
-- 6. Return success/error status

-- Example structure (you need to complete this):

-- First, create the audit logs table if it doesn't exist
CREATE TABLE IF NOT EXISTS customer_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id),
    action VARCHAR(50) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    changed_by VARCHAR(255) DEFAULT current_user,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the update_customer_company function
CREATE OR REPLACE FUNCTION update_customer_company(
    company_name VARCHAR(255),
    customer_id UUID
)
RETURNS JSON
LANGUAGE plpgsql
AS $$
DECLARE
    v_customer_exists BOOLEAN;
    v_old_company VARCHAR(255);
BEGIN
    -- Validate that company_name is not NULL
    IF company_name IS NULL THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Company name is required',
            'code', 'INVALID_INPUT'
        );
    END IF;

    -- Validate that company_name is not empty
    IF TRIM(company_name) = '' THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Company name is required',
            'code', 'INVALID_INPUT'
        );
    END IF;

    -- Check if customer exists and get old company value
    SELECT EXISTS(SELECT 1 FROM customers WHERE id = customer_id), 
           (SELECT company FROM customers WHERE id = customer_id)
    INTO v_customer_exists, v_old_company;

    IF NOT v_customer_exists THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Customer not found',
            'code', 'CUSTOMER_NOT_FOUND'
        );
    END IF;

    -- Update the company field
    UPDATE customers 
    SET company = company_name,
        updated_at = NOW()
    WHERE id = customer_id;

    -- Create audit log entry
    INSERT INTO customer_audit_logs (
        customer_id,
        action,
        old_value,
        new_value
    ) VALUES (
        customer_id,
        'UPDATE_COMPANY',
        v_old_company,
        company_name
    );

    -- Return success response
    RETURN json_build_object(
        'success', true,
        'message', 'Company updated successfully',
        'data', json_build_object(
            'customer_id', customer_id,
            'old_company', v_old_company,
            'new_company', company_name,
        )
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM,
            'code', 'DATABASE_ERROR'
        );
END;
$$;

