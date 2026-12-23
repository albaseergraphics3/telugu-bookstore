"use client";
import { useEffect } from "react";
import { toast } from "react-hot-toast";

export default function DatabaseStatus() {
  useEffect(() => {
    fetch("/api/db-status")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.active) {
          toast.error("MongoDB is inactive. Please check.");
        }
      })
      .catch(() => {
        toast.error("MongoDB connection failed!");
      });
  }, []);
  return null;
}