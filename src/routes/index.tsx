import { createFileRoute } from "@tanstack/react-router";
import { App } from "@/components/pos/app";

export const Route = createFileRoute("/")({ component: App });
