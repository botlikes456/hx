# Bundled theme fonts

These fonts are bundled for the docs-only themes so the look does not depend on
the visitor's installed fonts. Most are licensed under the SIL Open Font License
1.1; Chongxi Seal is CC BY-ND 3.0 TW. The full license text or source
note is next to this file.

| Family | Theme | Files | License |
|--------|-------|-------|---------|
| VT323 | Terminal body/headings | WOFF2 via `@fontsource/vt323` | `OFL-VT323.txt` |
| Share Tech Mono | Terminal code | WOFF2 via `@fontsource/share-tech-mono` | `OFL-ShareTechMono.txt` |
| JetBrains Mono | Terminal fallback | WOFF2 via `@fontsource/jetbrains-mono` | `OFL-JetBrainsMono.txt` |
| Fusion Pixel | Terminal CJK | `src/assets/fonts/fusion-pixel.ttf` | `OFL-FusionPixel.txt` |
| ZCOOL XiaoWei | Ink CJK | WOFF2 via `@fontsource/zcool-xiaowei` | `OFL-ZCOOLXiaoWei.txt` |
| ZCOOL QingKe HuangYou | Vaporwave CJK | WOFF2 via `@fontsource/zcool-qingke-huangyou` | `OFL-ZCOOLQingKeHuangYou.txt` |
| Chongxi Seal | Chu Lacquer primary face (all lzh text) | `src/assets/fonts/chongxi_seal.otf` (complete, unmodified) | CC BY-ND 3.0 TW; see `SOURCE-Chongxi-Seal.md` |
| Chakra Petch | Vaporwave body | WOFF2 via `@fontsource/chakra-petch` | `OFL-ChakraPetch.txt` |
| Jost | Vaporwave fallback | WOFF2 via `@fontsource/jost` | `OFL-Jost.txt` |
| Orbitron | Vaporwave headings | WOFF2 via `@fontsource/orbitron` | `OFL-Orbitron.txt` |

The Latin fonts cover Latin and Latin Extended. Fusion Pixel adds Simplified
Chinese glyphs for Terminal; ZCOOL XiaoWei adds an ink-brush Chinese face to
Ink; ZCOOL QingKe HuangYou adds a retro Chinese face to Vaporwave. Chu Lacquer
uses the complete unmodified Chongxi Seal for all lzh text. Characters without
a cmap entry, plus Latin and punctuation, fall back to ZCOOL XiaoWei / the
system stack. The other themes still fall back to the visitor's system CJK fonts.
