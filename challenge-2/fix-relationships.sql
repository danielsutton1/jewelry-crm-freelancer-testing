-- CHALLENGE 2: Fix foreign key relationships between communications and users tables
-- This file should contain your SQL to fix the relationships

-- TODO: Add foreign key constraints here
-- You need to:
-- 1. Add foreign key constraint for sender_id -> users.id
-- 2. Add foreign key constraint for recipient_id -> users.id
-- 3. Add indexes for performance
-- 4. Handle any existing data issues

-- Remove communications where sender or recipient doesn't exist
DELETE FROM communications 
WHERE sender_id IS NOT NULL 
  AND sender_id NOT IN (SELECT id FROM users);

DELETE FROM communications 
WHERE recipient_id IS NOT NULL 
  AND recipient_id NOT IN (SELECT id FROM users);

-- Add foreign key constraint for sender_id -> users.id
ALTER TABLE communications 
ADD CONSTRAINT fk_communications_sender 
FOREIGN KEY (sender_id) 
REFERENCES users(id) 
ON DELETE SET NULL  
ON UPDATE CASCADE;  

-- Add foreign key constraint for recipient_id -> users.id
ALTER TABLE communications 
ADD CONSTRAINT fk_communications_recipient 
FOREIGN KEY (recipient_id) 
REFERENCES users(id) 
ON DELETE SET NULL  
ON UPDATE CASCADE;  

-- Add indexes for query performance
CREATE INDEX IF NOT EXISTS idx_communications_sender_id 
ON communications(sender_id);

CREATE INDEX IF NOT EXISTS idx_communications_recipient_id 
ON communications(recipient_id);

-- Add composite index for common queries
CREATE INDEX IF NOT EXISTS idx_communications_created_at 
ON communications(created_at DESC);
