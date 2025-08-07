// src/components/RequireAuth.tsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import type { RootState } from "../store/store";

type Props = {
  children: JSX.Element;
};

export default function RequireAuth({ children }: Props): JSX.Element {
  const isLoggedIn = useSelector((state: RootState) => state.auth.value);

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}
