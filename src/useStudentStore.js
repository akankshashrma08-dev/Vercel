
import { create } from "zustand";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";

export const useStudentStore = create((set) => ({
    students: [],
    isLoading: false,

    getRecords: async () => {
        try {
            set({ isLoading: true });

            const { data, error } = await supabase
                .from("Students")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;

            set({ students: data });
        } catch (err) {
            toast.error(err.message || "Action failed...");
        } finally {
            set({ isLoading: false });
        }
    },

    addRecord: async (newStudent) => {
        try {
            set({ isLoading: true });

            const { data, error } = await supabase
                .from("Students")
                .insert([newStudent])
                .select();

            if (error) throw error;

            set((store) => ({
                students: [...store.students, data[0]],
            }));

            toast.success("Student added successfully!");
        } catch (err) {
            toast.error(err.message || "Action failed...");
        } finally {
            set({ isLoading: false });
        }
    },

    updateRecord: async (id, updatedData) => {
        try {
            set({ isLoading: true });

            const { data, error } = await supabase
                .from("Students")
                .update(updatedData)
                .eq("id", id)
                .select();

            if (error) throw error;

            set((store) => ({
                students: store.students.map((student) =>
                    String(student.id) === String(id)
                        ? data[0]
                        : student
                ),
            }));

            toast.success("Student updated successfully!");
        } catch (err) {
            toast.error(err.message || "Action failed...");
        } finally {
            set({ isLoading: false });
        }
    },

    deleteRecord: async (id) => {
        try {
            set({ isLoading: true });

            const { error } = await supabase
                .from("Students")
                .delete()
                .eq("id", id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter(
                    (student) => String(student.id) !== String(id)
                ),
            }));

            toast.success("Student deleted successfully!");
        } catch (err) {
            toast.error(err.message || "Action failed...");
        } finally {
            set({ isLoading: false });
        }
    },
}));
