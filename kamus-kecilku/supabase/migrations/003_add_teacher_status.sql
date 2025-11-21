-- Migration: Add status column to teachers table
ALTER TABLE teachers ADD COLUMN status TEXT DEFAULT 'pending';
