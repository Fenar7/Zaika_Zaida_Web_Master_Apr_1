import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, 'app')],
    prependData: `@import "styles/variables.scss";`,
  },
};

export default nextConfig;
