-- Migration: Add login_code to teachers table
ALTER TABLE teachers ADD COLUMN login_code TEXT;
