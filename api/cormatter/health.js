// Vercel function: /api/cormatter/health. The logic lives in api/_lib/cormatter.mjs.
import { nodeHandler } from "../_lib/cormatter.mjs";
export default (req, res) => nodeHandler("health", req, res);
