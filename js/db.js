(function () {
  const cfg = window.VITRIN_SUPABASE || {};
  let client = null;

  if (window.supabase && cfg.url && cfg.anonKey) {
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
  }

  window.VitrinDB = {
    client,
    async fetchPosts() {
      if (!client) return { data: null, error: new Error("Supabase not ready") };
      return await client
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });
    },
    async insertPost(payload) {
      if (!client) return { data: null, error: new Error("Supabase not ready") };
      return await client
        .from("posts")
        .insert([payload])
        .select()
        .single();
    },
    subscribePosts(onChange) {
      if (!client) return null;
      return client
        .channel("public:posts")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "posts" },
          (ev) => onChange && onChange(ev)
        )
        .subscribe();
    }
  };
})();
