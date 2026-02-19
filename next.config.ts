import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  sassOptions: {
    includePaths: [process.cwd()],
    prependData: `@import "app/styles/variables";`,
  },
};

export default nextConfig;
