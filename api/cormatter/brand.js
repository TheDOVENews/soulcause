// Vercel function: /api/cormatter/brand. The logic lives in api/_lib/cormatter.mjs.
import { nodeHandler } from "../_lib/cormatter.mjs";
export default (req, res) => nodeHandler("brand", req, res);
