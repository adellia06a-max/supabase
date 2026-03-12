import { supabase } from "./index";

const userService = {
    getUsers: async () => {
        const { data, error } = await supabase.from("users").select("*")
        if (error) {
            throw error;
        }
        return {data, error};
    },
    createUser: async (user) => {
        const { data, error } = await supabase.from("users").insert(user).select("*").single();
        if (error) {
            throw error;
        }   
        return {data, error};
    },
    uploadPhoto: async (file) => {
        const { data, error } = await supabase.storage
        .from("photos")
        .upload(file.name, file)
        
        if (error) {
            throw error;
        }   
        const { data: publicData } = await supabase.storage
        .from("photos")
        .getPublicUrl(file.name);
        return publicData.publicUrl;
    },



};


export const {
    getUsers,
    createUser,
    uploadPhoto
} = userService;