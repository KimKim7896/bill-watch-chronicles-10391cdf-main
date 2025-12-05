
import { useState, useCallback } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { AuthUser, UserRole } from '@/types/auth';

export const useUserProfile = () => {
  const [profileLoading, setProfileLoading] = useState(false);

  // Define valid role values as constants
  const adminRole: UserRole = "admin";
  const clerkRole: UserRole = "clerk";
  const publicRole: UserRole = "public";

  const fetchUserProfile = useCallback(async (userId: string): Promise<AuthUser | null> => {
    try {
      setProfileLoading(true);
      console.log("Fetching profile for user:", userId);
      const { data, error } = await supabase
        .from('profiles')
        .select('username, role')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching user profile:', error);

        // Check if it's a "not found" error (PGRST116)
        if (error.code === 'PGRST116' || error.message?.includes('No rows') || error.message?.includes('not found')) {
          console.warn('User profile not found for user:', userId);
          throw new Error('User profile not found. Please contact an administrator to set up your account.');
        }

        // Check for RLS/permission errors
        if (error.code === '42501' || error.message?.includes('permission denied') || error.message?.includes('row-level security')) {
          console.error('RLS permission error:', error);
          throw new Error('Permission denied: Unable to access user profile. Please contact support.');
        }

        // Check for network errors
        if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
          console.error('Network error detected:', error);
          throw new Error('Connection failed. Please check your internet connection or try again later.');
        }

        // For other errors, throw with a descriptive message
        throw new Error(`Failed to fetch user profile: ${error.message || 'Unknown error'}`);
      }

      if (data) {
        // Ensure role is never empty string, null or undefined
        let role: UserRole = publicRole;

        // Check if the role from DB is null, undefined or not in our allowed types
        if (data.role &&
          data.role.trim() !== '' &&
          (data.role === adminRole ||
            data.role === clerkRole ||
            data.role === publicRole)) {
          role = data.role as UserRole;
        } else {
          console.warn("Invalid role detected, defaulting to 'public'");
        }

        console.log("User profile retrieved:", { username: data.username, role });

        return {
          id: userId,
          username: data.username || '',
          role
        };
      }

      throw new Error('User profile data is missing');
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
      // Re-throw the error so it can be handled by the caller
      throw error;
    } finally {
      setProfileLoading(false);
    }
  }, []);

  return { fetchUserProfile, profileLoading };
};
