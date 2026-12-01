
import { create } from "zustand";
import { supabase } from "../supabaseClient";

export const useAuthStore = create((set) => ({
  user: null,
  isAuthLoading: true,

  setAuthUser: (user) =>
    set({
      user,
      isAuthLoading: false,
    }),

  signUp: async (name, email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }

      if (data.session) {
        set({
          user: data.user,
          isAuthLoading: false,
        });
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  signIn: async (email, password) => {
    try {
      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }

      set({
        user: data.user,
        isAuthLoading: false,
      });

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        return {
          success: false,
          message: error.message,
        };
      }

      set({
        user: null,
        isAuthLoading: false,
      });

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },
}));
