import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { areas } from "@/lib/areas";
import { routeTree } from "@/routeTree.gen";

describe("App routing", () => {
  it("matches all primary routes and every practice area slug", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = ["/", "/sobre", "/areas", "/contato", ...areas.map((a) => `/areas/${a.slug}`)];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, `route for ${path}`).not.toBe(rootRouteId);
    }
  });
});
