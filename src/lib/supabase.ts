import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://wxjocxlnlyftiavdszjk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Ag5O2Vi6yndwdO-bNtAmUg_Z6xkfIYQ";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type UserRole = "alumno" | "profesor";

export interface Perfil {
  id: string;
  nombre: string;
  rol: UserRole;
  created_at?: string;
}

export interface ResultadoMediaPipe {
  id: string;
  user_id: string;
  ejercicio: string;
  puntuacion: number;
  repeticiones: number;
  angulo_maximo: number;
  feedback: string;
  created_at: string;
  perfiles?: { nombre: string; rol: string } | null;
}
