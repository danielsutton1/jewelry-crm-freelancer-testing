-- CHALLENGE 1: Create the missing update_customer_company function
-- This file contains the SQL function definition with audit logging

-- First, create the customers table if it doesn't exist
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    company VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the audit logs table if it doesn't exist
CREATE TABLE IF NOT EXISTS customer_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    field_name VARCHAR(255) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    updated_by VARCHAR(255) DEFAULT 'system',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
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
    customer_exists BOOLEAN;
    old_company VARCHAR(255);
    result JSON;
BEGIN
    -- Validate input parameters
    IF company_name IS NULL OR TRIM(company_name) = '' THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Company name is required',
            'code', 'INVALID_INPUT'
        );
    END IF;

    IF customer_id IS NULL THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Customer ID is required',
            'code', 'INVALID_INPUT'
        );
    END IF;

    -- Check if customer exists and get current company value
    SELECT EXISTS(SELECT 1 FROM customers WHERE id = customer_id), 
           (SELECT company FROM customers WHERE id = customer_id)
    INTO customer_exists, old_company;

    IF NOT customer_exists THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Customer not found',
            'code', 'CUSTOMER_NOT_FOUND'
        );
    END IF;

    -- Check if the company name is actually different
    IF old_company = company_name THEN
        RETURN json_build_object(
            'success', true,
            'message', 'Company name unchanged',
            'data', json_build_object(
                'customer_id', customer_id,
                'company', company_name,
                'updated', false
            )
        );
    END IF;

    -- Update the customer's company
    UPDATE customers 
    SET company = company_name, 
        updated_at = NOW()
    WHERE id = customer_id;

    -- Check if update was successful
    IF NOT FOUND THEN
        RETURN json_build_object(
            'success', false,
            'error', 'Failed to update customer',
            'code', 'UPDATE_FAILED'
        );
    END IF;

    -- Create audit log entry
    INSERT INTO customer_audit_logs (customer_id, field_name, old_value, new_value, updated_by)
    VALUES (customer_id, 'company', old_company, company_name, 'system');

    -- Return success response
    RETURN json_build_object(
        'success', true,
        'message', 'Customer company updated successfully',
        'data', json_build_object(
            'customer_id', customer_id,
            'company', company_name,
            'updated', true,
            'previous_company', old_company
        )
    );

EXCEPTION
    WHEN OTHERS THEN
        -- Handle any unexpected database errors
        RETURN json_build_object(
            'success', false,
            'error', 'Database error: ' || SQLERRM,
            'code', 'DATABASE_ERROR'
        );
END;
$$;
