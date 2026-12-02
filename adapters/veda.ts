import type { AdapterExport } from "../utils/adapter.ts";

// Checkpoint integration retired on 2026-12-02: Veda's legacy points host no
// longer resolves. This does not describe Veda's current products or programs.
// Keep this module network-free and skip it for all address types.
export default {
  fetch: () =>
    Promise.reject(
      new Error("Veda points lookup unavailable: adapter retired"),
    ),
  data: () => ({}),
  total: () => ({}),
  supportedAddressTypes: [],
} satisfies AdapterExport;

/*
ARCHIVED IMPLEMENTATION — DISABLED, NOT EXECUTABLE
Verify the program and a public wallet endpoint before restoring access.

import type { AdapterExport } from "../utils/adapter.ts";
import { maybeWrapCORSProxy } from "../utils/cors.ts";

const API_URL = await maybeWrapCORSProxy(
  "https://app.veda.tech/api/user-veda-points?userAddress={address}",
);

type ChainPoints = {
  vaults: Record<string, { name: string; totalPoints: number }>;
};

type API_RESPONSE = {
  userTotalVedaPointsSum: number;
} & Record<string, ChainPoints | number>;

const emptyResponse = (): API_RESPONSE => ({
  userTotalVedaPointsSum: 0,
});

export default {
  fetch: async (address: string): Promise<API_RESPONSE> => {
    const res = await fetch(API_URL.replace("{address}", address), {
      headers: {
        Accept: "application/json",
        "User-Agent": "Checkpoint API (https://checkpoint.exchange)",
      },
    });

    if (!res.ok) {
      throw new Error(`Veda points request failed with status ${res.status}`);
    }

    const data = await res.json() as {
      Response?: API_RESPONSE;
      error?: string;
    };
    if (data.error) {
      throw new Error(`Veda points request returned error: ${data.error}`);
    }

    return data.Response ?? emptyResponse();
  },
  data: (data: API_RESPONSE) => {
    return Object.fromEntries(
      Object.entries(data).flatMap(([chain, chainData]) => {
        if (
          chainData &&
          typeof chainData === "object" &&
          !Array.isArray(chainData) &&
          "vaults" in chainData &&
          chainData.vaults &&
          typeof chainData.vaults === "object"
        ) {
          return Object.values(chainData.vaults).map((
            { name, totalPoints },
          ) => [
            `${chain}#${name}`,
            totalPoints,
          ]);
        }

        return [];
      }),
    );
  },
  total: (data: API_RESPONSE) => data.userTotalVedaPointsSum,
  supportedAddressTypes: ["evm"],
} as AdapterExport;
*/
