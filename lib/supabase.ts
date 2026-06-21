import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

const supabaseUrl = "https://xznmbftmkkdsrcrwdblt.supabase.co/rest/v1/";

const supabaseKey = "sb_publishable_eOCiUf-jWqp4pb6yQoA2Yw_BBDXFO6R";

export const supabase = createClient(supabaseUrl, supabaseKey);
