/* =========================================================
   Supabase Cloud Sync Configuration (Optional)
   ---------------------------------------------------------
   Fill in your Supabase project URL and public Anon Key to
   enable real cross-device account login & cloud progress sync.
   Leave empty to use Local Account Mode + JSON Backup out of
   the box (you can also configure these in the app's Account modal).
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});

  LusoFlow.SUPABASE_CONFIG = {
    url: "", // e.g. "https://your-project-ref.supabase.co"
    anonKey: "", // e.g. "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  };
})(window);
