"use client";
import { useEffect } from "react";
import { finishEmailLink } from "./actions";

export function EmailLink() {
  useEffect(()=>{
    const token=new URLSearchParams(location.hash.slice(1)).get("access_token");
    if (!token) return;
    history.replaceState(null,"",location.pathname);
    const data=new FormData(); data.set("token",token);
    void finishEmailLink(data);
  },[]);
  return null;
}
