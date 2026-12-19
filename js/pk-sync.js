(function () {
  const PK_STORAGE_KEY = "vitrin_pk_scores_v1";

  function getClient() {
    return (window.VitrinDB && window.VitrinDB.client) || window.supabaseClient || null;
  }

  function loadLocalScores() {
    try {
      return Object.assign({ left: 897, right: 742, updatedAt: Date.now() }, JSON.parse(localStorage.getItem(PK_STORAGE_KEY) || "{}"));
    } catch (_) {
      return { left: 897, right: 742, updatedAt: Date.now() };
    }
  }

  function saveLocalScores(scores) {
    try { localStorage.setItem(PK_STORAGE_KEY, JSON.stringify(scores)); } catch (_) {}
  }

  async function fetchPkScores(roomId) {
    const local = loadLocalScores();
    const client = getClient();
    if (!client || !roomId) return local;
    try {
      const { data, error } = await client
        .from("room_messages")
        .select("body,gift_label,created_at")
        .eq("post_id", roomId)
        .order("created_at", { ascending: false })
        .limit(80);
      if (error || !Array.isArray(data)) return local;

      let left = 897;
      let right = 742;
      data.slice().reverse().forEach((row) => {
        const lbl = String(row.gift_label || "");
        const match = lbl.match(/PK_(LEFT|RIGHT)_(\d+)/);
        if (match) {
          const pts = Number(match[2] || 0);
          if (match[1] === "LEFT") left += pts;
          if (match[1] === "RIGHT") right += pts;
        }
      });
      const merged = { left, right, updatedAt: Date.now() };
      saveLocalScores(merged);
      return merged;
    } catch (_) {
      return local;
    }
  }

  async function sendPkGift(roomId, side, points, giftName) {
    const normalizedSide = side === "right" ? "right" : "left";
    const pts = Math.max(1, Number(points || 50));
    const current = loadLocalScores();
    const next = {
      left: current.left + (normalizedSide === "left" ? pts : 0),
      right: current.right + (normalizedSide === "right" ? pts : 0),
      updatedAt: Date.now()
    };
    saveLocalScores(next);

    if (window.VitrinDB && typeof window.VitrinDB.sendRoomMessage === "function" && roomId) {
      const tag = `PK_${normalizedSide.toUpperCase()}_${pts}`;
      const body = `هدیه ${giftName || "رز طلایی"} (+${pts} PK)`;
      try {
        await window.VitrinDB.sendRoomMessage(roomId, body, "بیننده ویترین", tag);
      } catch (err) {
        console.error("PK gift sync error:", err);
      }
    }
    return next;
  }

  function subscribePk(roomId, onUpdate) {
    const client = getClient();
    if (!client || !roomId || typeof client.channel !== "function") return null;
    return client
      .channel("pk-room-" + roomId)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "room_messages", filter: `post_id=eq.${roomId}` }, async () => {
        const scores = await fetchPkScores(roomId);
        if (typeof onUpdate === "function") onUpdate(scores);
      })
      .subscribe();
  }

  window.VitrinPK = { loadLocalScores, fetchPkScores, sendPkGift, subscribePk };
})();
