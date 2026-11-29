import { Component, type ErrorInfo, type ReactNode } from "react";
import { useWorld } from "@/store/useWorld";

/** If anything in the WebGL tree throws, fall back to the static backdrop. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("3D scene failed, using static fallback", error, info.componentStack);
    useWorld.getState().setWebgl(false);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
