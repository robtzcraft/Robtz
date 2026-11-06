
import { createClient } from "@supabase/supabase-js";

const supabase: any = createClient(
    String( process.env.NEXT_PUBLIC_SUPABASE_URL ),
    String( process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY )
);

export {
    supabase
}

