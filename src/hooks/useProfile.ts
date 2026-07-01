import { useEffect, useState } from "react";
import type { ProfileDetailResponse } from "@/types";
import { loadProfileByUsername } from "@/data/profileLoader";

type Status = "loading" | "success" | "not-found" | "error";

interface ProfileResult {
  status: Status;
  data: ProfileDetailResponse | null;
}

interface LoadedState extends ProfileResult {
  /** Which username the stored result belongs to. */
  username?: string;
}

/**
 * Loads a profile JSON by username with proper loading/not-found/error states.
 *
 * State is only mutated inside async callbacks (never synchronously in the
 * effect body), and the "loading" state is *derived* during render whenever the
 * stored result doesn't match the requested username. This avoids cascading
 * renders and guards against out-of-order responses / unmount races.
 */
export function useProfile(username: string | undefined): ProfileResult {
  const [state, setState] = useState<LoadedState>({
    status: "loading",
    data: null,
  });

  useEffect(() => {
    if (!username) return;
    let active = true;

    loadProfileByUsername(username)
      .then((data) => {
        if (!active) return;
        setState({
          username,
          data,
          status: data ? "success" : "not-found",
        });
      })
      .catch(() => {
        if (active) setState({ username, data: null, status: "error" });
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (!username) return { status: "not-found", data: null };
  // Result hasn't caught up with the requested username yet -> still loading.
  if (state.username !== username) return { status: "loading", data: null };
  return { status: state.status, data: state.data };
}
