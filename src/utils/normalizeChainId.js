/**
 * Normalize MetaMask / app chain id to a decimal number.
 * @param {string|number|bigint|undefined|null} chainId
 * @returns {number}
 */
export function normalizeChainId(chainId) {
  if (chainId === undefined || chainId === null || chainId === '') {
    return NaN;
  }
  if (typeof chainId === 'number' && Number.isFinite(chainId)) {
    return chainId;
  }
  if (typeof chainId === 'bigint') {
    return Number(chainId);
  }
  const s = String(chainId).trim();
  if (s.startsWith('0x') || s.startsWith('0X')) {
    return parseInt(s, 16);
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
