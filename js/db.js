(function () {
  const cfg = window.VITRIN_SUPABASE || {};
  let client = null;

  if (window.supabase && cfg.url && cfg.anonKey) {
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
  }

  function sanitizeFileName(name) {
    return String(name || "media.jpg")
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .slice(-60);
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
    },

    async uploadPostMedia(file) {
      if (!client || !file) return { url: null, error: new Error("No file or client") };
      const path = `posts/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(file.name)}`;
      const { error } = await client.storage
        .from("post-media")
        .upload(path, file, { cacheControl: "3600", upsert: false });
      if (error) return { url: null, error };
      const { data } = client.storage.from("post-media").getPublicUrl(path);
      return { url: data && data.publicUrl ? data.publicUrl : null, error: null };
    },

    async fetchRoomMessages(postId) {
      if (!client || !postId) return { data: [], error: null };
      return await client
        .from("room_messages")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: true })
        .limit(100);
    },

    async sendRoomMessage(postId, body, sender, giftLabel) {
      if (!client) return { data: null, error: new Error("Supabase not ready") };
      return await client
        .from("room_messages")
        .insert([{
          post_id: postId,
          body: String(body || "").trim(),
          sender: String(sender || "مهمان").trim() || "مهمان",
          gift_label: giftLabel || null
        }])
        .select()
        .single();
    },

    subscribeRoomMessages(postId, onInsert) {
      if (!client || !postId) return null;
      return client
        .channel(`room:${postId}`)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "room_messages",
            filter: `post_id=eq.${postId}`
          },
          (payload) => onInsert && onInsert(payload.new)
        )
        .subscribe();
    }
  };
})();
